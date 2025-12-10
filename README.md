# TrafficFlow AI - Traffic Density Tracking System

## Overview
TrafficFlow AI is a real-time traffic density tracking system built with **React** and **TensorFlow.js**. It runs entirely in the browser, using computer vision to detect vehicles from a live camera feed. It calculates traffic density and dynamically adjusts traffic signal wait times to optimize flow.

This system replaces traditional loop detectors with an intelligent vision-based approach, capable of running on edge devices or directly in the browser without backend latency.

## Features

- **Real-time Object Detection**: Uses the MobileNet V2 (COCO-SSD) model via TensorFlow.js to detect vehicles (cars, trucks, buses, motorcycles) with high accuracy.
- **Density Classification**: Automatically categorizes traffic logic:
  - **Low Density**: < 5 vehicles
  - **Medium Density**: 5-10 vehicles
  - **High Density**: > 10 vehicles
- **Adaptive Signal Control**: Adjusts signal timers dynamically:
  - Low → **10 seconds**
  - Medium → **30 seconds**
  - High → **60 seconds**
- **Visual Analytics**:
  - Live video feed with bounding box overlays.
  - Real-time FPS (Frames Per Second) performance counter.
  - Dashboard showing vehicle count and system status.

## Project Structure

The project is designed with a modular component architecture:

| File | Description |
|------|-------------|
| `components/TrafficTracker.tsx` | **Main Engine**. Handles webcam stream, loads the ML model, and runs the detection loop. |
| `components/SignalController.tsx` | **Visual Output**. Renders the traffic light and dynamic countdown timer. |
| `components/StatsPanel.tsx` | **Dashboard**. Displays density metrics, vehicle counts, and FPS. |
| `utils/trafficLogic.ts` | **Logic Core**. Pure functions that calculate density levels and wait times based on count. |
| `types.ts` | **Type Definitions**. Shared TypeScript interfaces for application state. |

## Technology Stack

- **Frontend**: React 19, TypeScript
- **AI/ML**: TensorFlow.js (`@tensorflow-models/coco-ssd`)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

## How It Works

1. **Capture**: The application captures a video stream from the user's webcam using the MediaDevices API.
2. **Detect**: Frames are passed to the COCO-SSD Deep Learning model, which identifies objects in the image.
3. **Filter**: The system filters results to strictly look for traffic-related classes: `car`, `truck`, `bus`, `motorcycle`.
4. **Analyze**: 
   - The vehicle count is passed to `trafficLogic.ts`.
   - Thresholds determine if traffic is Low, Medium, or High.
5. **Act**: The `SignalController` updates the green light duration based on the analyzed density.

## Getting Started

1. The application will request **Camera Permissions** on launch. Allow access to enable real-time tracking.
2. Wait a moment for the Neural Network model to load (indicated by a spinner).
3. Once active, point the camera at a street or traffic scene.
4. Bounding boxes will appear around vehicles, and the dashboard will update instantly.
