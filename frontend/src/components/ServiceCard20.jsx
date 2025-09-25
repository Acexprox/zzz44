import React, { useState } from 'react';
import { Waves2, Anchor, Ship, ArrowRight, Fish } from 'lucide-react';

const ServiceCard20 = () => {
  const [depth, setDepth] = useState(1);

  return (
    <div className="relative w-80 h-96 bg-gradient-to-b from-cyan-200 via-blue-400 to-indigo-800 rounded-3xl overflow-hidden shadow-2xl">
      {/* Ocean surface */}
      <div className="absolute top-0 left-0 right-0 h-16">
        <svg className="w-full h-full" viewBox="0 0 320 64" preserveAspectRatio="none">
          <path
            d="M0,32 Q80,16 160,32 T320,32 L320,0 L0,0 Z"
            fill="rgba(255,255,255,0.3)"
            className="animate-wave"
          />
          <path
            d="M0,40 Q80,24 160,40 T320,40 L320,0 L0,0 Z"
            fill="rgba(255,255,255,0.2)"
            className="animate-wave-reverse"
          />
        </svg>
      </div>

      {/* Depth indicator */}
      <div className="absolute top-4 right-4 bg-navy-900/80 backdrop-blur-sm rounded-lg p-2 border border-cyan-400/50">
        <div className="text-cyan-300 text-xs font-mono">DEPTH: -{depth * 10}m</div>
      </div>

      {/* Depth control */}
      <div className="absolute top-6 left-6 flex flex-col gap-2">
        <button
          onClick={() => setDepth(Math.max(1, depth - 1))}
          className="w-6 h-6 bg-cyan-500/30 backdrop-blur-sm rounded border border-cyan-400/50 flex items-center justify-center text-white text-xs hover:bg-cyan-500/50 transition-colors"
        >
          ↑
        </button>
        <button
          onClick={() => setDepth(Math.min(5, depth + 1))}
          className="w-6 h-6 bg-cyan-500/30 backdrop-blur-sm rounded border border-cyan-400/50 flex items-center justify-center text-white text-xs hover:bg-cyan-500/50 transition-colors"
        >
          ↓
        </button>
      </div>

      {/* Floating sea creatures */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-12 text-cyan-300 animate-swim opacity-70">
          <Fish className="w-4 h-4" />
        </div>
        <div className="absolute top-32 right-16 text-blue-300 animate-swim-reverse opacity-60" style={{ animationDelay: '2s' }}>
          <Fish className="w-3 h-3" />
        </div>
        <div className="absolute top-48 left-20 text-indigo-300 animate-swim opacity-50" style={{ animationDelay: '4s' }}>
          <Fish className="w-5 h-5" />
        </div>
      </div>

      {/* Bubbles */}
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 bg-white/40 rounded-full animate-bubble"
          style={{
            left: `${20 + Math.random() * 60}%`,
            bottom: `${Math.random() * 20}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${3 + Math.random() * 2}s`
          }}
        />
      ))}

      {/* Submarine periscope */}
      <div className="absolute top-16 left-1/2 transform -translate-x-1/2">
        <div className="w-3 h-12 bg-gray-600 rounded-t-full relative">
          <div className="absolute top-0 left-1/2 w-6 h-2 bg-gray-500 rounded-full transform -translate-x-1/2 -translate-y-1"></div>
        </div>
      </div>

      {/* Content submarine */}
      <div className="relative z-10 p-6 pt-20">
        <div className="bg-navy-900/90 backdrop-blur-sm rounded-2xl p-6 border border-cyan-400/30 shadow-2xl">
          {/* Submarine dashboard */}
          <div className="text-center mb-6">
            <div className="flex items-center justify-center gap-3 mb-3">
              <Ship className="w-6 h-6 text-cyan-400" />
              <h3 className="text-xl font-bold text-white">بطائق الكترونية</h3>
            </div>
            <div className="text-cyan-300 text-sm font-mono">SUBMARINE SERVICES</div>
          </div>

          {/* Sonar display */}
          <div className="relative mb-6">
            <div className="w-20 h-20 mx-auto border-2 border-emerald-400 rounded-full flex items-center justify-center bg-emerald-400/10">
              <div className={`w-1 h-8 bg-emerald-400 origin-bottom animate-sonar-sweep`}></div>
              <div className="absolute inset-2 border border-emerald-400/50 rounded-full"></div>
              <div className="absolute inset-4 border border-emerald-400/30 rounded-full"></div>
            </div>
          </div>

          {/* Navigation system */}
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-cyan-500/20 backdrop-blur-sm rounded-xl border border-cyan-400/30">
              <div className="w-2 h-2 bg-cyan-400 rounded-full animate-ping"></div>
              <span className="text-cyan-100 font-medium text-sm">فئات متعددة</span>
              <div className="ml-auto text-cyan-400 text-xs font-mono">ACTIVE</div>
            </div>
            
            <div className="flex items-center gap-3 p-3 bg-blue-500/20 backdrop-blur-sm rounded-xl border border-blue-400/30">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-ping"></div>
              <span className="text-blue-100 font-medium text-sm">توافق عالمي</span>
              <div className="ml-auto text-blue-400 text-xs font-mono">ONLINE</div>
            </div>
            
            <div className="flex items-center gap-3 p-3 bg-indigo-500/20 backdrop-blur-sm rounded-xl border border-indigo-400/30">
              <div className="w-2 h-2 bg-indigo-400 rounded-full animate-ping"></div>
              <span className="text-indigo-100 font-medium text-sm">باقات متنوعة</span>
              <div className="ml-auto text-indigo-400 text-xs font-mono">READY</div>
            </div>
          </div>
        </div>
      </div>

      {/* Submarine control button */}
      <div className="absolute bottom-6 left-6 right-6">
        <button className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white py-3 px-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:from-cyan-700 hover:to-blue-700 transition-all duration-300 shadow-lg border border-cyan-400/50">
          <Anchor className="w-4 h-4" />
          <span>المزيد</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <style jsx>{`
        @keyframes wave {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(-25px); }
        }
        @keyframes wave-reverse {
          0%, 100% { transform: translateX(-25px); }
          50% { transform: translateX(0); }
        }
        @keyframes swim {
          0%, 100% { transform: translateX(0) scaleX(1); }
          50% { transform: translateX(20px) scaleX(-1); }
        }
        @keyframes swim-reverse {
          0%, 100% { transform: translateX(20px) scaleX(-1); }
          50% { transform: translateX(0) scaleX(1); }
        }
        @keyframes bubble {
          0% { transform: translateY(0) scale(0); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(-200px) scale(1); opacity: 0; }
        }
        @keyframes sonar-sweep {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .animate-wave { animation: wave 6s ease-in-out infinite; }
        .animate-wave-reverse { animation: wave-reverse 8s ease-in-out infinite; }
        .animate-swim { animation: swim 8s ease-in-out infinite; }
        .animate-swim-reverse { animation: swim-reverse 10s ease-in-out infinite; }
        .animate-bubble { animation: bubble 4s ease-out infinite; }
        .animate-sonar-sweep { animation: sonar-sweep 3s linear infinite; }
      `}</style>
    </div>
  );
};

export default ServiceCard20;