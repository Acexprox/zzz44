import React, { useState } from 'react';
import { Flower2, Leaf, Sun, ArrowRight, TreePine } from 'lucide-react';

const ServiceCard15 = () => {
  const [season, setSeason] = useState('spring');
  
  const seasons = {
    spring: { bg: 'from-green-300 to-emerald-400', accent: 'text-green-600', icon: Flower2 },
    summer: { bg: 'from-yellow-300 to-orange-400', accent: 'text-orange-600', icon: Sun },
    autumn: { bg: 'from-orange-300 to-red-400', accent: 'text-orange-700', icon: Leaf }
  };

  const currentSeason = seasons[season];

  return (
    <div className={`relative w-80 h-96 bg-gradient-to-br ${currentSeason.bg} rounded-3xl overflow-hidden shadow-2xl transition-all duration-1000`}>
      {/* Organic shapes background */}
      <div className="absolute inset-0">
        <svg className="w-full h-full opacity-30" viewBox="0 0 320 384">
          <path 
            d="M50,100 Q100,50 150,100 T250,100 Q280,130 250,160 Q200,180 150,160 Q100,180 50,160 Q20,130 50,100 Z" 
            fill="rgba(255,255,255,0.3)"
            className="animate-float-organic"
          />
          <circle cx="80" cy="200" r="30" fill="rgba(255,255,255,0.2)" className="animate-pulse-slow" />
          <ellipse cx="240" cy="280" rx="40" ry="25" fill="rgba(255,255,255,0.25)" className="animate-float-organic-2" />
        </svg>
      </div>

      {/* Floating nature elements */}
      <div className="absolute inset-0">
        <div className="absolute top-12 left-8 animate-float-1">
          <Flower2 className="w-8 h-8 text-white/60" />
        </div>
        <div className="absolute top-20 right-12 animate-float-2">
          <Leaf className="w-6 h-6 text-white/50" />
        </div>
        <div className="absolute bottom-32 left-16 animate-float-3">
          <TreePine className="w-7 h-7 text-white/40" />
        </div>
        <div className="absolute bottom-20 right-8 animate-float-1" style={{ animationDelay: '1s' }}>
          <currentSeason.icon className="w-5 h-5 text-white/50" />
        </div>
      </div>

      {/* Season selector */}
      <div className="absolute top-6 right-6 flex gap-2">
        {Object.entries(seasons).map(([seasonKey, seasonData]) => (
          <button
            key={seasonKey}
            onClick={() => setSeason(seasonKey)}
            className={`w-8 h-8 bg-white/30 backdrop-blur-sm rounded-full border-2 transition-all duration-300 flex items-center justify-center ${
              season === seasonKey ? 'border-white scale-110' : 'border-white/50 hover:scale-105'
            }`}
          >
            <seasonData.icon className="w-4 h-4 text-white" />
          </button>
        ))}
      </div>

      {/* Natural header */}
      <div className="absolute top-6 left-6">
        <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl border border-white/30 flex items-center justify-center">
          <currentSeason.icon className="w-6 h-6 text-white" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 p-6 pt-24 text-white">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold mb-3">بطائق الكترونية</h3>
          <div className="flex items-center justify-center gap-2">
            <div className="w-2 h-2 bg-white/60 rounded-full"></div>
            <div className="h-px bg-white/50 w-8"></div>
            <currentSeason.icon className="w-4 h-4" />
            <div className="h-px bg-white/50 w-8"></div>
            <div className="w-2 h-2 bg-white/60 rounded-full"></div>
          </div>
        </div>

        {/* Organic feature cards */}
        <div className="space-y-4">
          <div className="bg-white/20 backdrop-blur-sm rounded-3xl p-4 border border-white/30 transform hover:scale-105 transition-all duration-500">
            <div className="flex items-center gap-4">
              <div className="w-12 h-8 bg-white/40 rounded-full flex items-center justify-center">
                <Flower2 className="w-4 h-4 text-white" />
              </div>
              <span className="font-medium">فئات متعددة</span>
            </div>
          </div>

          <div className="bg-white/20 backdrop-blur-sm rounded-3xl p-4 border border-white/30 transform hover:scale-105 transition-all duration-500 mr-6">
            <div className="flex items-center gap-4">
              <div className="w-8 h-12 bg-white/40 rounded-full flex items-center justify-center">
                <Leaf className="w-4 h-4 text-white" />
              </div>
              <span className="font-medium">توافق عالمي</span>
            </div>
          </div>

          <div className="bg-white/20 backdrop-blur-sm rounded-3xl p-4 border border-white/30 transform hover:scale-105 transition-all duration-500">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-white/40 rounded-full flex items-center justify-center">
                <TreePine className="w-4 h-4 text-white" />
              </div>
              <span className="font-medium">باقات متنوعة</span>
            </div>
          </div>
        </div>
      </div>

      {/* Natural growth button */}
      <div className="absolute bottom-6 left-6 right-6">
        <button className="w-full bg-white/20 backdrop-blur-sm text-white py-3 px-4 rounded-3xl font-semibold flex items-center justify-center gap-2 hover:bg-white/30 transition-all duration-500 border border-white/30 group">
          <Flower2 className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
          <span>المزيد</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <style jsx>{`
        @keyframes float-organic {
          0%, 100% { transform: translateY(0) rotate(0deg) scale(1); }
          33% { transform: translateY(-10px) rotate(2deg) scale(1.05); }
          66% { transform: translateY(5px) rotate(-1deg) scale(0.95); }
        }
        @keyframes float-organic-2 {
          0%, 100% { transform: translateX(0) rotate(0deg); }
          50% { transform: translateX(10px) rotate(5deg); }
        }
        @keyframes float-1 {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(10deg); }
        }
        @keyframes float-2 {
          0%, 100% { transform: translateY(-5px) rotate(-5deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes float-3 {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-12px) rotate(-8deg); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.1); }
        }
        .animate-float-organic { animation: float-organic 8s ease-in-out infinite; }
        .animate-float-organic-2 { animation: float-organic-2 10s ease-in-out infinite; }
        .animate-float-1 { animation: float-1 6s ease-in-out infinite; }
        .animate-float-2 { animation: float-2 7s ease-in-out infinite; }
        .animate-float-3 { animation: float-3 8s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 4s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default ServiceCard15;