import React from 'react';
import TrafficTracker from './components/TrafficTracker';
import { Camera } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8">
      <header className="max-w-7xl mx-auto mb-8 flex items-center justify-between border-b border-slate-800 pb-6">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-2.5 rounded-lg shadow-lg shadow-blue-900/50">
            <Camera className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              TrafficFlow AI
            </h1>
            <p className="text-sm text-slate-500 font-medium">Adaptive Signal Control System</p>
          </div>
        </div>
        <div className="hidden md:block">
           <span className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-mono text-slate-400">
             v1.0.0 • TensorFlow.js
           </span>
        </div>
      </header>

      <main>
        <TrafficTracker />
      </main>

      <footer className="max-w-7xl mx-auto mt-12 pt-6 border-t border-slate-900 text-center text-slate-600 text-sm">
        <p>Traffic Density Tracking System &copy; {new Date().getFullYear()}</p>
        <p className="mt-1 text-xs">Powered by TensorFlow.js (COCO-SSD) & React</p>
      </footer>
    </div>
  );
}

export default App;