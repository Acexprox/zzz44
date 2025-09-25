import React from 'react';
import { Atom, Orbit, Zap, ArrowRight } from 'lucide-react';

const ServiceCard6 = () => {
  return (
    <div className="relative w-80 h-96 bg-slate-950 text-white rounded-3xl overflow-hidden shadow-2xl">
      {/* Animated atomic background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-64 h-64 border border-emerald-400/30 rounded-full animate-spin-slow"></div>
          <div className="absolute top-1/2 left-1/2 w-48 h-48 border border-blue-400/30 rounded-full animate-reverse-spin transform -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute top-1/2 left-1/2 w-32 h-32 border border-purple-400/30 rounded-full animate-spin transform -translate-x-1/2 -translate-y-1/2"></div>
          
          {/* Central core */}
          <div className="absolute top-1/2 left-1/2 w-16 h-16 bg-gradient-to-br from-emerald-400 to-blue-400 rounded-full transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
            <Atom className="w-8 h-8 text-white" />
          </div>
          
          {/* Orbiting particles */}
          <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-emerald-400 rounded-full transform -translate-x-1/2 -translate-y-1/2 animate-orbit-1"></div>
          <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-blue-400 rounded-full transform -translate-x-1/2 -translate-y-1/2 animate-orbit-2"></div>
          <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-purple-400 rounded-full transform -translate-x-1/2 -translate-y-1/2 animate-orbit-3"></div>
        </div>
      </div>

      {/* Content overlay */}
      <div className="relative z-10 p-6 h-full flex flex-col">
        {/* Title in top corner */}
        <div className="absolute top-6 right-6 bg-black/50 backdrop-blur-sm rounded-xl p-3 border border-emerald-400/50">
          <h3 className="text-lg font-bold text-emerald-400">بطائق الكترونية</h3>
        </div>

        {/* Feature nodes */}
        <div className="mt-20 space-y-6 flex-1">
          <div className="flex items-center gap-4 bg-black/30 backdrop-blur-sm rounded-xl p-4 border border-emerald-400/30">
            <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse"></div>
            <span className="text-emerald-100">فئات متعددة</span>
          </div>
          
          <div className="flex items-center gap-4 bg-black/30 backdrop-blur-sm rounded-xl p-4 border border-blue-400/30 mr-8">
            <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
            <span className="text-blue-100">توافق عالمي</span>
          </div>
          
          <div className="flex items-center gap-4 bg-black/30 backdrop-blur-sm rounded-xl p-4 border border-purple-400/30">
            <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse"></div>
            <span className="text-purple-100">باقات متنوعة</span>
          </div>
        </div>

        {/* Action button */}
        <button className="bg-gradient-to-r from-emerald-400 to-blue-400 text-slate-900 py-3 px-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:from-emerald-500 hover:to-blue-500 transition-all duration-300">
          <span>المزيد</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <style jsx>{`
        @keyframes spin-slow {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        @keyframes reverse-spin {
          from { transform: translate(-50%, -50%) rotate(360deg); }
          to { transform: translate(-50%, -50%) rotate(0deg); }
        }
        @keyframes orbit-1 {
          from { transform: translate(-50%, -50%) rotate(0deg) translateX(120px) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg) translateX(120px) rotate(-360deg); }
        }
        @keyframes orbit-2 {
          from { transform: translate(-50%, -50%) rotate(120deg) translateX(90px) rotate(-120deg); }
          to { transform: translate(-50%, -50%) rotate(480deg) translateX(90px) rotate(-480deg); }
        }
        @keyframes orbit-3 {
          from { transform: translate(-50%, -50%) rotate(240deg) translateX(60px) rotate(-240deg); }
          to { transform: translate(-50%, -50%) rotate(600deg) translateX(60px) rotate(-600deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        .animate-reverse-spin {
          animation: reverse-spin 15s linear infinite;
        }
        .animate-orbit-1 {
          animation: orbit-1 10s linear infinite;
        }
        .animate-orbit-2 {
          animation: orbit-2 8s linear infinite;
        }
        .animate-orbit-3 {
          animation: orbit-3 12s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default ServiceCard6;