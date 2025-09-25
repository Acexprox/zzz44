import React, { useState } from 'react';
import { Cpu, Monitor, Smartphone, ArrowRight, Wifi } from 'lucide-react';

const ServiceCard10 = () => {
  const [activeCircuit, setActiveCircuit] = useState(0);

  return (
    <div className="relative w-80 h-96 bg-slate-900 rounded-2xl overflow-hidden shadow-2xl">
      {/* Circuit board background */}
      <div className="absolute inset-0">
        <svg className="w-full h-full opacity-20" viewBox="0 0 320 384">
          <defs>
            <pattern id="circuit" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <g stroke="currentColor" strokeWidth="1" fill="none" className="text-emerald-400">
                <path d="M0,20 L10,20 L15,15 L25,15 L30,20 L40,20" />
                <path d="M20,0 L20,10 L15,15 L15,25 L20,30 L20,40" />
                <circle cx="15" cy="15" r="2" fill="currentColor" />
                <circle cx="25" cy="25" r="2" fill="currentColor" />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#circuit)" />
        </svg>
      </div>

      {/* Glowing circuit paths */}
      <div className="absolute inset-0">
        <div className="absolute top-16 left-8 right-8 h-px bg-gradient-to-r from-transparent via-emerald-400 to-transparent animate-pulse"></div>
        <div className="absolute top-32 left-12 w-px h-16 bg-gradient-to-b from-transparent via-blue-400 to-transparent animate-pulse"></div>
        <div className="absolute bottom-20 left-8 right-8 h-px bg-gradient-to-r from-transparent via-purple-400 to-transparent animate-pulse"></div>
      </div>

      {/* Microchip header */}
      <div className="relative z-10 p-6">
        <div className="bg-slate-800 border border-emerald-400/50 rounded-lg p-4 mb-6 shadow-lg shadow-emerald-400/20">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-bold text-emerald-400">بطائق الكترونية</h3>
            <Cpu className="w-6 h-6 text-emerald-400" />
          </div>
          <div className="flex gap-1">
            {[0, 1, 2].map((index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-colors duration-500 ${
                  activeCircuit === index ? 'bg-emerald-400' : 'bg-slate-600'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Digital display panels */}
        <div className="space-y-3">
          <div 
            className="bg-slate-800 border border-blue-400/50 rounded-lg p-3 cursor-pointer hover:border-blue-400 transition-colors duration-300"
            onClick={() => setActiveCircuit(0)}
          >
            <div className="flex items-center gap-3">
              <Monitor className="w-5 h-5 text-blue-400" />
              <div className="flex-1">
                <div className="text-blue-100 font-mono text-sm">فئات متعددة</div>
                <div className="text-blue-400/70 font-mono text-xs">MULTI_CATEGORY</div>
              </div>
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-blink"></div>
            </div>
          </div>

          <div 
            className="bg-slate-800 border border-purple-400/50 rounded-lg p-3 cursor-pointer hover:border-purple-400 transition-colors duration-300"
            onClick={() => setActiveCircuit(1)}
          >
            <div className="flex items-center gap-3">
              <Wifi className="w-5 h-5 text-purple-400" />
              <div className="flex-1">
                <div className="text-purple-100 font-mono text-sm">توافق عالمي</div>
                <div className="text-purple-400/70 font-mono text-xs">GLOBAL_SYNC</div>
              </div>
              <div className="w-2 h-2 bg-purple-400 rounded-full animate-blink"></div>
            </div>
          </div>

          <div 
            className="bg-slate-800 border border-orange-400/50 rounded-lg p-3 cursor-pointer hover:border-orange-400 transition-colors duration-300"
            onClick={() => setActiveCircuit(2)}
          >
            <div className="flex items-center gap-3">
              <Smartphone className="w-5 h-5 text-orange-400" />
              <div className="flex-1">
                <div className="text-orange-100 font-mono text-sm">باقات متنوعة</div>
                <div className="text-orange-400/70 font-mono text-xs">VAR_PACKAGES</div>
              </div>
              <div className="w-2 h-2 bg-orange-400 rounded-full animate-blink"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Power button */}
      <div className="absolute bottom-6 left-6 right-6">
        <button className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-slate-900 py-3 px-4 rounded-lg font-bold font-mono flex items-center justify-center gap-2 hover:from-emerald-400 hover:to-emerald-500 transition-all duration-300 shadow-lg shadow-emerald-500/25">
          <span>EXECUTE</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Status LEDs */}
      <div className="absolute top-6 left-6 flex gap-2">
        <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
        <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
        <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <style jsx>{`
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0.3; }
        }
        .animate-blink {
          animation: blink 2s infinite;
        }
      `}</style>
    </div>
  );
};

export default ServiceCard10;