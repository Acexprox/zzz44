import React, { useState } from 'react';
import { Waves, Droplets, ArrowRight, Fish } from 'lucide-react';

const ServiceCard9 = () => {
  const [ripples, setRipples] = useState([]);

  const createRipple = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const newRipple = { id: Date.now(), x, y };
    setRipples(prev => [...prev, newRipple]);
    
    setTimeout(() => {
      setRipples(prev => prev.filter(ripple => ripple.id !== newRipple.id));
    }, 1000);
  };

  return (
    <div 
      className="relative w-80 h-96 bg-gradient-to-b from-sky-400 via-cyan-500 to-blue-600 rounded-3xl overflow-hidden shadow-2xl cursor-pointer"
      onClick={createRipple}
    >
      {/* Animated waves background */}
      <div className="absolute inset-0">
        <svg className="absolute bottom-0 w-full h-32" viewBox="0 0 320 128" preserveAspectRatio="none">
          <path
            d="M0,64 Q80,32 160,64 T320,64 L320,128 L0,128 Z"
            fill="rgba(255,255,255,0.1)"
            className="animate-wave-1"
          />
          <path
            d="M0,80 Q80,48 160,80 T320,80 L320,128 L0,128 Z"
            fill="rgba(255,255,255,0.05)"
            className="animate-wave-2"
          />
        </svg>
        
        {/* Floating bubbles */}
        <div className="absolute top-20 left-12 w-3 h-3 bg-white/30 rounded-full animate-float-1"></div>
        <div className="absolute top-32 right-16 w-2 h-2 bg-white/40 rounded-full animate-float-2"></div>
        <div className="absolute top-48 left-20 w-4 h-4 bg-white/20 rounded-full animate-float-3"></div>
        <div className="absolute bottom-20 right-12 w-2 h-2 bg-white/50 rounded-full animate-float-1"></div>
      </div>

      {/* Ripple effects */}
      {ripples.map(ripple => (
        <div
          key={ripple.id}
          className="absolute pointer-events-none"
          style={{ left: ripple.x - 20, top: ripple.y - 20 }}
        >
          <div className="w-10 h-10 border-2 border-white/50 rounded-full animate-ripple"></div>
        </div>
      ))}

      {/* Floating fish */}
      <div className="absolute top-16 right-8 text-white/60 animate-swim-1">
        <Fish className="w-6 h-6" />
      </div>
      <div className="absolute top-40 left-12 text-white/40 animate-swim-2 transform scale-75">
        <Fish className="w-6 h-6" />
      </div>

      {/* Content */}
      <div className="relative z-10 p-6 text-white">
        {/* Header with water drop */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-3xl mb-4 border border-white/30">
            <Droplets className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-bold mb-2">بطائق الكترونية</h3>
          <div className="flex items-center justify-center gap-2">
            <Waves className="w-4 h-4" />
            <div className="h-px bg-white/50 w-12"></div>
            <Waves className="w-4 h-4" />
          </div>
        </div>

        {/* Floating feature cards */}
        <div className="space-y-4">
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 border border-white/30 transform hover:translate-y-1 transition-transform duration-300">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-white/70 rounded-full animate-pulse"></div>
              <span className="font-medium">فئات متعددة</span>
            </div>
          </div>

          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 border border-white/30 transform hover:translate-y-1 transition-transform duration-300 mr-4">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-white/70 rounded-full animate-pulse"></div>
              <span className="font-medium">توافق عالمي</span>
            </div>
          </div>

          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 border border-white/30 transform hover:translate-y-1 transition-transform duration-300">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-white/70 rounded-full animate-pulse"></div>
              <span className="font-medium">باقات متنوعة</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action button */}
      <div className="absolute bottom-6 left-6 right-6">
        <button className="w-full bg-white/20 backdrop-blur-sm text-white py-3 px-4 rounded-2xl font-semibold flex items-center justify-center gap-2 hover:bg-white/30 transition-all duration-300 border border-white/30">
          <span>المزيد</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <style jsx>{`
        @keyframes wave-1 {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(-25px); }
        }
        @keyframes wave-2 {
          0%, 100% { transform: translateX(-25px); }
          50% { transform: translateX(0); }
        }
        @keyframes float-1 {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        @keyframes float-2 {
          0%, 100% { transform: translateY(-10px) rotate(0deg); }
          50% { transform: translateY(-30px) rotate(-180deg); }
        }
        @keyframes float-3 {
          0%, 100% { transform: translateY(-5px) rotate(0deg); }
          50% { transform: translateY(-25px) rotate(90deg); }
        }
        @keyframes swim-1 {
          0%, 100% { transform: translateX(0) translateY(0) rotate(0deg); }
          25% { transform: translateX(10px) translateY(-5px) rotate(5deg); }
          50% { transform: translateX(5px) translateY(-10px) rotate(-5deg); }
          75% { transform: translateX(-5px) translateY(-5px) rotate(3deg); }
        }
        @keyframes swim-2 {
          0%, 100% { transform: translateX(0) translateY(0) rotate(0deg); }
          33% { transform: translateX(-8px) translateY(5px) rotate(-3deg); }
          66% { transform: translateX(8px) translateY(10px) rotate(3deg); }
        }
        @keyframes ripple {
          0% { transform: scale(0.5); opacity: 1; }
          100% { transform: scale(3); opacity: 0; }
        }
        .animate-wave-1 { animation: wave-1 6s ease-in-out infinite; }
        .animate-wave-2 { animation: wave-2 8s ease-in-out infinite; }
        .animate-float-1 { animation: float-1 4s ease-in-out infinite; }
        .animate-float-2 { animation: float-2 5s ease-in-out infinite; }
        .animate-float-3 { animation: float-3 6s ease-in-out infinite; }
        .animate-swim-1 { animation: swim-1 8s ease-in-out infinite; }
        .animate-swim-2 { animation: swim-2 10s ease-in-out infinite; }
        .animate-ripple { animation: ripple 1s ease-out; }
      `}</style>
    </div>
  );
};

export default ServiceCard9;