import React, { createContext, useContext, useState, ReactNode } from 'react';
import { SmartDevice, VehicleState, DeviceType } from '../types';

interface SystemContextType {
  devices: SmartDevice[];
  vehicle: VehicleState;
  toggleDevice: (id: string, state?: boolean) => void;
  setDeviceValue: (id: string, value: number) => void;
  updateVehicle: (updates: Partial<VehicleState>) => void;
}

const SystemContext = createContext<SystemContextType | undefined>(undefined);

const INITIAL_DEVICES: SmartDevice[] = [
  { id: 'light-lr', name: 'Living Room Lights', type: DeviceType.LIGHT, isOn: false, room: 'Living Room' },
  { id: 'light-kit', name: 'Kitchen Spotlights', type: DeviceType.LIGHT, isOn: true, room: 'Kitchen' },
  { id: 'thermo-main', name: 'Main Thermostat', type: DeviceType.THERMOSTAT, isOn: true, value: 22, room: 'Hallway' },
  { id: 'lock-front', name: 'Front Door', type: DeviceType.LOCK, isOn: true, room: 'Entrance' }, // isOn = Locked
];

const INITIAL_VEHICLE: VehicleState = {
  locked: true,
  climateActive: false,
  temperature: 20,
  batteryLevel: 82,
  range: 340,
  location: 'Home Garage',
  charging: true,
};

export const SystemProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [devices, setDevices] = useState<SmartDevice[]>(INITIAL_DEVICES);
  const [vehicle, setVehicle] = useState<VehicleState>(INITIAL_VEHICLE);

  const toggleDevice = (id: string, state?: boolean) => {
    setDevices(prev => prev.map(d => {
      if (d.id === id) {
        return { ...d, isOn: state !== undefined ? state : !d.isOn };
      }
      return d;
    }));
  };

  const setDeviceValue = (id: string, value: number) => {
    setDevices(prev => prev.map(d => {
      if (d.id === id) {
        return { ...d, value };
      }
      return d;
    }));
  };

  const updateVehicle = (updates: Partial<VehicleState>) => {
    setVehicle(prev => ({ ...prev, ...updates }));
  };

  return (
    <SystemContext.Provider value={{ devices, vehicle, toggleDevice, setDeviceValue, updateVehicle }}>
      {children}
    </SystemContext.Provider>
  );
};

export const useSystem = () => {
  const context = useContext(SystemContext);
  if (!context) throw new Error('useSystem must be used within SystemProvider');
  return context;
};