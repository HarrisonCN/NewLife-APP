import React from 'react';
import { useSystem } from '../context/SystemContext';
import { Zap, ShieldCheck, Thermometer, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Dashboard: React.FC = () => {
  const { devices, vehicle } = useSystem();
  
  const activeLights = devices.filter(d => d.type === 'LIGHT' && d.isOn).length;
  const thermostat = devices.find(d => d.type === 'THERMOSTAT');

  return (
    <div className="space-y-6 pb-10">
      {/* Welcome Card */}
      <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-3xl p-6 shadow-xl shadow-indigo-900/30 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
            <Zap size={120} />
        </div>
        <h2 className="text-lg font-medium text-indigo-100">Good Evening, User</h2>
        <p className="text-3xl font-bold mt-1 mb-4">All Systems Nominal</p>
        <div className="flex gap-4">
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 flex-1">
                <p className="text-xs text-indigo-200">Energy Usage</p>
                <p className="text-xl font-bold">12.4 kWh</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 flex-1">
                <p className="text-xs text-indigo-200">Security</p>
                <div className="flex items-center gap-1">
                    <ShieldCheck size={16} className="text-emerald-300"/>
                    <p className="text-xl font-bold">Armed</p>
                </div>
            </div>
        </div>
      </div>

      {/* Quick Actions Grid */}
      <div className="grid grid-cols-2 gap-4">
        <Link to="/home" className="bg-slate-800/50 backdrop-blur-sm border border-white/5 p-4 rounded-2xl hover:bg-slate-800 transition-colors">
            <div className="flex justify-between items-start mb-2">
                <div className="p-2 bg-amber-500/20 rounded-lg text-amber-500">
                    <Zap size={20} />
                </div>
                <span className="text-2xl font-bold">{activeLights}</span>
            </div>
            <p className="text-sm text-slate-400">Lights On</p>
        </Link>
        
        <Link to="/home" className="bg-slate-800/50 backdrop-blur-sm border border-white/5 p-4 rounded-2xl hover:bg-slate-800 transition-colors">
            <div className="flex justify-between items-start mb-2">
                <div className="p-2 bg-rose-500/20 rounded-lg text-rose-500">
                    <Thermometer size={20} />
                </div>
                <span className="text-2xl font-bold">{thermostat?.value}°C</span>
            </div>
            <p className="text-sm text-slate-400">Avg Temp</p>
        </Link>

        <Link to="/vehicle" className="col-span-2 bg-slate-800/50 backdrop-blur-sm border border-white/5 p-4 rounded-2xl hover:bg-slate-800 transition-colors flex items-center justify-between">
            <div className="flex items-center gap-4">
                 <div className="p-3 bg-blue-500/20 rounded-xl text-blue-500">
                    <MapPin size={24} />
                </div>
                <div>
                    <h3 className="font-semibold text-lg">Newlife Model X</h3>
                    <p className="text-sm text-slate-400">{vehicle.location}</p>
                </div>
            </div>
            <div className="text-right">
                <span className="text-xl font-bold text-emerald-400">{vehicle.batteryLevel}%</span>
                <p className="text-xs text-slate-500">{vehicle.range} km</p>
            </div>
        </Link>
      </div>
    </div>
  );
};