import React, { useState } from 'react';
import { Rocket, Satellite, Star, ArrowRight, Orbit } from 'lucide-react';

const ServiceCard16 = () => {
  const [launched, setLaunched] = useState(false);

  return (
    <div className="relative w-80 h-96 bg-gradient-to-b from-slate-900 via-indigo-900 to-purple-900 rounded-3xl overflow-hidden shadow-2xl">
      {/* Starfield background */}
      <div className="absolute inset-0">
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-twinkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      {/* Nebula clouds */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-32 h-20 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-1/3 left-1/4 w-24 h-16 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Rocket ship */}
      <div className={`absolute top-8 right-8 transition-all duration-2000 ${launched ? 'transform -translate-y-full translate-x-full rotate-45' : ''}`}>
        <div className="relative">
          <Rocket className="w-8 h-8 text-white animate-bounce" />
          {launched && (
            <div className="absolute -bottom-2 left-1/2 w-2 h-8 bg-gradient-to-t from-orange-400 to-transparent rounded-full animate-flicker"></div>
          )}
        </div>
      </div>

      {/* Orbiting satellites */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <div className="relative w-32 h-32">
          <div className="absolute inset-0 border border-blue-400/30 rounded-full animate-spin-slow"></div>
          <Satellite className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 text-blue-400 animate-orbit" />
          
          <div className="absolute inset-4 border border-purple-400/30 rounded-full animate-reverse-spin">
            <Star className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 text-purple-400 fill-current" />
          </div>
        </div>
      </div>

      {/* Content panel */}
      <div className="relative z-10 p-6 text-white">
        <div className="bg-black/40 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
          <div className="text-center mb-6">
            <h3 className="text-xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              بطائق الكترونية
            </h3>
            <div className="flex items-center justify-center gap-2">
              <Orbit className="w-4 h-4 text-blue-400" />
              <div className="h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent w-12"></div>
              <Star className="w-4 h-4 text-purple-400 fill-current" />
            </div>
          </div>

          {/* Space mission features */}
          <div className="space-y-3">
            <div className="bg-blue-500/20 backdrop-blur-sm rounded-xl p-3 border border-blue-400/30">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                <span className="text-blue-100 font-medium">فئات متعددة</span>
                <div className="ml-auto text-blue-400 text-xs">Mission 1</div>
              </div>
            </div>
            
            <div className="bg-purple-500/20 backdrop-blur-sm rounded-xl p-3 border border-purple-400/30">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                <span className="text-purple-100 font-medium">توافق عالمي</span>
                <div className="ml-auto text-purple-400 text-xs">Mission 2</div>
              </div>
            </div>
            
            <div className="bg-cyan-500/20 backdrop-blur-sm rounded-xl p-3 border border-cyan-400/30">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                <span className="text-cyan-100 font-medium">باقات متنوعة</span>
                <div className="ml-auto text-cyan-400 text-xs">Mission 3</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Launch button */}
      <div className="absolute bottom-6 left-6 right-6">
        <button 
          onClick={() => setLaunched(!launched)}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg shadow-blue-500/25"
        >
          <span>المزيد</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <style jsx>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; transform: scale(0.5); }
          50% { opacity: 1; transform: scale(1); }
        }
        @keyframes flicker {
          0%, 100% { opacity: 0.8; }
          50% { opacity: 0.4; }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes reverse-spin {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes orbit {
          from { transform: translate(-50%, -50%) rotate(0deg) translateX(64px) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg) translateX(64px) rotate(-360deg); }
        }
        .animate-twinkle { animation: twinkle 2s ease-in-out infinite; }
        .animate-flicker { animation: flicker 0.3s ease-in-out infinite; }
        .animate-spin-slow { animation: spin-slow 20s linear infinite; }
        .animate-reverse-spin { animation: reverse-spin 15s linear infinite; }
        .animate-orbit { animation: orbit 10s linear infinite; }
      `}</style>
    </div>
  );
};

export default ServiceCard16;