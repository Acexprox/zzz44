import React, { useState } from 'react';
import { Map, MapPin, Navigation, ArrowRight, Compass } from 'lucide-react';

const ServiceCard12 = () => {
  const [selectedLocation, setSelectedLocation] = useState(0);
  const locations = [
    { name: 'فئات متعددة', coords: { x: 20, y: 30 } },
    { name: 'توافق عالمي', coords: { x: 60, y: 50 } },
    { name: 'باقات متنوعة', coords: { x: 40, y: 70 } }
  ];

  return (
    <div className="relative w-80 h-96 bg-gradient-to-b from-emerald-50 to-teal-50 rounded-2xl overflow-hidden shadow-xl border border-emerald-200">
      {/* Map background */}
      <div className="absolute inset-0 opacity-20">
        <svg className="w-full h-full" viewBox="0 0 320 384">
          <defs>
            <pattern id="mapGrid" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M0,0 L32,0 M0,0 L0,32" stroke="currentColor" strokeWidth="1" fill="none" className="text-emerald-300"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#mapGrid)" />
          
          {/* Map roads */}
          <path d="M0,150 Q100,120 200,150 T320,150" stroke="currentColor" strokeWidth="3" fill="none" className="text-emerald-400 opacity-50"/>
          <path d="M150,0 Q120,100 150,200 T150,384" stroke="currentColor" strokeWidth="3" fill="none" className="text-emerald-400 opacity-50"/>
        </svg>
      </div>

      {/* Compass rose */}
      <div className="absolute top-4 right-4 w-16 h-16">
        <div className="w-full h-full border-2 border-emerald-400 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center">
          <Compass className="w-8 h-8 text-emerald-600 animate-spin" style={{ animationDuration: '20s' }} />
        </div>
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1 text-emerald-600 text-xs font-bold">N</div>
      </div>

      {/* Header */}
      <div className="relative z-10 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
            <Map className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-xl font-bold text-slate-800">بطائق الكترونية</h3>
        </div>

        {/* Interactive map */}
        <div className="relative bg-white/60 backdrop-blur-sm rounded-xl p-4 mb-6 border border-emerald-200 h-32">
          <div className="relative w-full h-full">
            {locations.map((location, index) => (
              <button
                key={index}
                className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${
                  selectedLocation === index ? 'scale-125' : 'hover:scale-110'
                }`}
                style={{ 
                  left: `${location.coords.x}%`, 
                  top: `${location.coords.y}%` 
                }}
                onClick={() => setSelectedLocation(index)}
              >
                <div className={`w-4 h-4 rounded-full border-2 border-white shadow-lg ${
                  selectedLocation === index 
                    ? 'bg-emerald-500 animate-ping' 
                    : 'bg-emerald-400'
                }`}>
                  <MapPin className="w-6 h-6 text-emerald-600 absolute -top-1 -left-1" />
                </div>
              </button>
            ))}
            
            {/* Route lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              <path 
                d={`M ${locations[0].coords.x * 3.2},${locations[0].coords.y * 1.28} Q ${locations[1].coords.x * 3.2},${locations[1].coords.y * 1.28} ${locations[2].coords.x * 3.2},${locations[2].coords.y * 1.28}`} 
                stroke="currentColor" 
                strokeWidth="2" 
                fill="none" 
                className="text-emerald-400 opacity-60"
                strokeDasharray="5,5"
              />
            </svg>
          </div>
        </div>

        {/* Location info */}
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-emerald-200">
          <div className="flex items-center gap-3">
            <Navigation className="w-5 h-5 text-emerald-600" />
            <div>
              <div className="font-semibold text-slate-800">{locations[selectedLocation].name}</div>
              <div className="text-slate-600 text-sm">الموقع النشط</div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation button */}
      <div className="absolute bottom-6 left-6 right-6">
        <button className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white py-3 px-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 shadow-lg">
          <span>المزيد</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Coordinate display */}
      <div className="absolute bottom-20 left-4 bg-black/80 text-emerald-400 px-2 py-1 rounded text-xs font-mono">
        {locations[selectedLocation].coords.x}°N {locations[selectedLocation].coords.y}°E
      </div>
    </div>
  );
};

export default ServiceCard12;