export type DensityLevel = 'Low' | 'Medium' | 'High';

export interface TrafficStats {
  vehicleCount: number;
  density: DensityLevel;
  waitTime: number;
  lastUpdated: number;
}

export interface DetectionBox {
  bbox: [number, number, number, number];
  class: string;
  score: number;
}

export const TRAFFIC_THRESHOLDS = {
  LOW: 4,     // < 5 vehicles
  MEDIUM: 10, // < 11 vehicles
};

export const WAIT_TIMES = {
  LOW: 10,
  MEDIUM: 30,
  HIGH: 60,
};

export const VEHICLE_CLASSES = ['car', 'truck', 'bus', 'motorcycle'];