export enum DeviceType {
  LIGHT = 'LIGHT',
  THERMOSTAT = 'THERMOSTAT',
  LOCK = 'LOCK',
  OUTLET = 'OUTLET'
}

export interface SmartDevice {
  id: string;
  name: string;
  type: DeviceType;
  isOn: boolean;
  value?: number; // For temperature or brightness
  room: string;
}

export interface VehicleState {
  locked: boolean;
  climateActive: boolean;
  temperature: number;
  batteryLevel: number;
  range: number;
  location: string;
  charging: boolean;
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  isToolOutput?: boolean;
}

export enum NavigationTab {
  DASHBOARD = 'dashboard',
  HOME = 'home',
  VEHICLE = 'vehicle',
  ASSISTANT = 'assistant'
}