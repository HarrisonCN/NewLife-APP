import React from 'react';
import { useSystem } from '../context/SystemContext';
import { Lightbulb, Thermometer, Lock, Power } from 'lucide-react';
import { DeviceType } from '../types';

export const SmartHome: React.FC = () => {
  const { devices, toggleDevice, setDeviceValue } = useSystem();

  const getIcon = (type: DeviceType) => {
    switch (type) {
      case DeviceType.LIGHT: return <Lightbulb size={20} />;
      case DeviceType.THERMOSTAT: return <Thermometer size={20} />;
      case DeviceType.LOCK: return <Lock size={20} />;
      default: return <Power size={20} />;
    }
  };

  const getColor = (type: DeviceType, isOn: boolean) => {
    if (!isOn) return 'text-slate-400 bg-slate-800';
    switch (type) {
      case DeviceType.LIGHT: return 'text-amber-400 bg-amber-400/20';
      case DeviceType.THERMOSTAT: return 'text-rose-400 bg-rose-400/20';
      case DeviceType.LOCK: return 'text-emerald-400 bg-emerald-400/20';
      default: return 'text-indigo-400 bg-indigo-400/20';
    }
  };

  return (
    <div className="space-y-6">
       {/* Visual Representation (Mock Floorplan feel) */}
       <div className="h-48 w-full bg-slate-800/30 rounded-3xl border border-white/5 flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600607686527-6fb886090705?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')] bg-cover bg-center opacity-30 mix-blend-overlay"></div>
            <div className="z-10 text-center">
                <h3 className="text-xl font-light tracking-widest uppercase text-white/80">My Home</h3>
                <p className="text-xs text-white/50">4 Devices Active</p>
            </div>
       </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {devices.map((device) => (
          <div key={device.id} className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex flex-col justify-between h-32 relative overflow-hidden group">
            
            <div className="flex justify-between items-start z-10">
                <div className={`p-3 rounded-full ${getColor(device.type, device.isOn)} transition-colors duration-300`}>
                    {getIcon(device.type)}
                </div>
                <div className="form-control">
                    <label className="label cursor-pointer p-0">
                        <input 
                            type="checkbox" 
                            className="toggle toggle-primary toggle-sm" 
                            checked={device.isOn}
                            onChange={() => toggleDevice(device.id)} 
                            // Using a simple styled checkbox logic instead of daisyUI for pure Tailwind
                            style={{appearance: 'none'}} 
                        />
                         <div 
                            onClick={() => toggleDevice(device.id)}
                            className={`w-10 h-6 rounded-full p-1 cursor-pointer transition-colors duration-300 ${device.isOn ? 'bg-indigo-500' : 'bg-slate-700'}`}>
                            <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${device.isOn ? 'translate-x-4' : ''}`}></div>
                         </div>
                    </label>
                </div>
            </div>

            <div className="z-10">
                <h4 className="font-medium text-lg text-slate-200">{device.name}</h4>
                <div className="flex justify-between items-end">
                     <p className="text-xs text-slate-500">{device.room}</p>
                     {device.type === DeviceType.THERMOSTAT && (
                         <div className="flex items-center gap-2">
                             <button onClick={() => device.value && setDeviceValue(device.id, device.value - 1)} className="text-slate-400 hover:text-white">-</button>
                             <span className="font-bold">{device.value}°</span>
                             <button onClick={() => device.value && setDeviceValue(device.id, device.value + 1)} className="text-slate-400 hover:text-white">+</button>
                         </div>
                     )}
                </div>
            </div>

            {/* Glow Effect */}
            {device.isOn && (
                <div className={`absolute -bottom-10 -right-10 w-32 h-32 rounded-full blur-[50px] opacity-20 transition-colors duration-300 
                    ${device.type === DeviceType.LIGHT ? 'bg-amber-500' : 
                      device.type === DeviceType.THERMOSTAT ? 'bg-rose-500' : 
                      'bg-indigo-500'}`} 
                />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};