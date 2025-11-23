import React, { useState, useRef, useEffect } from 'react';
import { useSystem } from '../context/SystemContext';
import { createChatSession } from '../services/geminiService';
import { Send, Bot, User, Mic, Sparkles } from 'lucide-react';
import { Message } from '../types';
import { Chat, GenerateContentResponse, Part } from '@google/genai';

export const Assistant: React.FC = () => {
  const { devices, vehicle, toggleDevice, setDeviceValue, updateVehicle } = useSystem();
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'model', text: 'Hello! I am Newlife AIOS. I control your home and vehicle. How can I help?' }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatSessionRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatSessionRef.current = createChatSession();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async () => {
    if (!inputText.trim() || !chatSessionRef.current) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', text: inputText };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      let result: GenerateContentResponse = await chatSessionRef.current.sendMessage({ message: userMsg.text });
      
      // Handle Tool Calls Loop
      let candidate = result.candidates?.[0];
      let parts = candidate?.content?.parts || [];
      
      // Check for function calls
      // We loop in case the model wants to call multiple tools in sequence (though usually it does one batch)
      // For this simplified version, we handle one round of tool calls.
      const functionCalls = parts.filter(part => part.functionCall).map(part => part.functionCall!);

      if (functionCalls.length > 0) {
        const functionResponseParts: Part[] = [];

        for (const call of functionCalls) {
          const { name, args } = call;
          let responseResult = {};

          console.log(`Executing tool: ${name}`, args);

          if (name === 'controlHomeDevice') {
             const deviceId = args['deviceId'] as string;
             const action = args['action'] as string;
             const value = args['value'] as number;

             if (action === 'turnOn') toggleDevice(deviceId, true);
             if (action === 'turnOff') toggleDevice(deviceId, false);
             if (action === 'setValue' && value !== undefined) setDeviceValue(deviceId, value);
             
             responseResult = { status: 'ok', message: `Device ${deviceId} ${action} executed.` };
          } 
          else if (name === 'controlVehicle') {
             const action = args['action'] as string;
             const temp = args['temperature'] as number;

             if (action === 'lock') updateVehicle({ locked: true });
             if (action === 'unlock') updateVehicle({ locked: false });
             if (action === 'startClimate') updateVehicle({ climateActive: true, temperature: temp || 22 });
             if (action === 'stopClimate') updateVehicle({ climateActive: false });

             responseResult = { status: 'ok', message: `Vehicle ${action} executed.` };
          }
          else if (name === 'getSystemStatus') {
             // Pass current state
             responseResult = { devices, vehicle };
          }

          // Construct the response part correctly wrapping it in 'functionResponse'
          functionResponseParts.push({
            functionResponse: {
                name: name,
                response: { result: responseResult },
                id: call.id
            }
          });
        }

        // Send the execution results back to the model
        if (functionResponseParts.length > 0) {
             result = await chatSessionRef.current.sendMessage({
                message: functionResponseParts
            });
        }
      }

      // Final text response
      const text = result.text;
      if (text) {
        setMessages(prev => [...prev, { id: Date.now().toString(), role: 'model', text }]);
      }

    } catch (error) {
      console.error("Gemini Error:", error);
      setMessages(prev => [...prev, { id: Date.now().toString(), role: 'model', text: 'I encountered an error connecting to the Newlife network.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-full relative">
      <div className="flex-1 overflow-y-auto space-y-4 pr-2 pb-24 scrollbar-thin scrollbar-thumb-slate-700">
        <div className="text-center py-4 opacity-50">
            <Sparkles size={32} className="mx-auto text-indigo-400 mb-2" />
            <p className="text-xs text-slate-400">Powered by Newlife AIOS</p>
        </div>
        
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex max-w-[85%] gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg ${msg.role === 'user' ? 'bg-indigo-600' : 'bg-gradient-to-br from-cyan-500 to-blue-600'}`}>
                {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div className={`p-3 rounded-2xl text-sm leading-relaxed shadow-md ${
                msg.role === 'user' 
                  ? 'bg-indigo-600 text-white rounded-tr-none' 
                  : 'bg-slate-800 text-slate-200 rounded-tl-none border border-slate-700'
              }`}>
                {msg.text}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
             <div className="flex max-w-[85%] gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                   <Bot size={16} />
                </div>
                <div className="bg-slate-800 p-3 rounded-2xl rounded-tl-none border border-slate-700 flex gap-1 items-center h-10">
                   <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                   <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                   <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="absolute bottom-4 left-0 w-full bg-slate-900/90 backdrop-blur-md rounded-2xl p-2 border border-slate-700 flex items-center gap-2 shadow-2xl">
        <button className="p-3 text-slate-400 hover:text-white transition-colors">
            <Mic size={20} />
        </button>
        <input 
            type="text" 
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Control home or vehicle..."
            className="flex-1 bg-transparent border-none outline-none text-white placeholder-slate-500 h-10"
        />
        <button 
            onClick={handleSendMessage}
            disabled={isLoading || !inputText.trim()}
            className="p-3 bg-indigo-600 rounded-xl text-white hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-lg shadow-indigo-900/20 active:scale-95 transform duration-100">
            <Send size={20} />
        </button>
      </div>
    </div>
  );
};