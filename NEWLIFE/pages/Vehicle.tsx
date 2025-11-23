import React from 'react';
import { useSystem } from '../context/SystemContext';
import { Lock, Unlock, Fan, BatteryCharging, Navigation, Zap } from 'lucide-react';

export const Vehicle: React.FC = () => {
  const { vehicle, updateVehicle } = useSystem();

  return (
    <div className="space-y-6">
      {/* Car Visualizer */}
      <div className="relative h-64 w-full bg-gradient-to-b from-slate-800 to-slate-900 rounded-3xl overflow-hidden flex items-center justify-center border border-white/5 shadow-2xl">
         <div className="absolute top-4 left-6 z-10">
            <h2 className="text-2xl font-bold tracking-tight">Newlife Model X</h2>
            <p className="text-slate-400 text-sm">Parked • {vehicle.location}</p>
         </div>
         
         {/* Car Image Placeholder */}
         <img 
            src="https://images.unsplash.com/photo-1617788138017-80ad40651399?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
            alt="Car" 
            className="absolute inset-0 w-full h-full object-cover opacity-60"
         />
         <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />

         {/* Charging Status Overlay */}
         <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
            <div>
                <div className="flex items-center gap-2 mb-1">
                    <BatteryCharging size={20} className={vehicle.charging ? "text-emerald-400 animate-pulse" : "text-slate-400"} />
                    <span className="text-3xl font-bold font-mono">{vehicle.batteryLevel}%</span>
                </div>
                <p className="text-xs text-slate-400">
                    {vehicle.charging ? 'Charging • 45m remaining' : 'Not Charging'}
                </p>
            </div>
            <div className="text-right">
                <span className="text-2xl font-bold font-mono">{vehicle.range}</span>
                <span className="text-sm text-slate-400 ml-1">km</span>
                <p className="text-xs text-slate-400">Est. Range</p>
            </div>
         </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-2 gap-4">
        <button 
            onClick={() => updateVehicle({ locked: !vehicle.locked })}
            className={`p-6 rounded-2xl border transition-all duration-300 flex flex-col items-center gap-3
            ${vehicle.locked 
                ? 'bg-slate-900 border-slate-700 text-slate-300' 
                : 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400'}`}
        >
            {vehicle.locked ? <Lock size={32} /> : <Unlock size={32} />}
            <span className="font-medium">{vehicle.locked ? 'Locked' : 'Unlocked'}</span>
        </button>

        <button 
            onClick={() => updateVehicle({ climateActive: !vehicle.climateActive })}
            className={`p-6 rounded-2xl border transition-all duration-300 flex flex-col items-center gap-3 relative overflow-hidden
            ${vehicle.climateActive 
                ? 'bg-rose-500/10 border-rose-500/50 text-rose-400' 
                : 'bg-slate-900 border-slate-700 text-slate-300'}`}
        >
            <Fan size={32} className={vehicle.climateActive ? 'animate-spin-slow' : ''} />
            <span className="font-medium">{vehicle.climateActive ? 'Climate On' : 'Climate Off'}</span>
            {vehicle.climateActive && <span className="text-xs opacity-70">{vehicle.temperature}°C</span>}
        </button>
      </div>

      {/* Stats List */}
      <div className="bg-slate-900 border border-white/5 rounded-2xl p-4 space-y-4">
          <div className="flex items-center justify-between p-2 border-b border-white/5 pb-4">
              <div className="flex items-center gap-3">
                  <div className="p-2 bg-indigo-500/20 text-indigo-400 rounded-lg"><Navigation size={18} /></div>
                  <span className="text-sm font-medium">Last Trip</span>
              </div>
              <span className="text-sm text-slate-400">Today, 8:45 AM</span>
          </div>
          <div className="flex items-center justify-between p-2">
              <div className="flex items-center gap-3">
                  <div className="p-2 bg-amber-500/20 text-amber-400 rounded-lg"><Zap size={18} /></div>
                  <span className="text-sm font-medium">Efficiency</span>
              </div>
              <span className="text-sm text-slate-400">185 Wh/km</span>
          </div>
      </div>
    </div>
  );
};