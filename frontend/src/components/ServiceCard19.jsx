import React, { useState } from 'react';
import { Mountain, Trees, Cloud, ArrowRight, Sun } from 'lucide-react';

const ServiceCard19 = () => {
  const [weather, setWeather] = useState('sunny');

  return (
    <div className={`relative w-80 h-96 rounded-3xl overflow-hidden shadow-2xl transition-all duration-1000 ${
      weather === 'sunny' ? 'bg-gradient-to-b from-sky-300 via-sky-400 to-emerald-400' :
      weather === 'cloudy' ? 'bg-gradient-to-b from-gray-300 via-gray-400 to-slate-500' :
      'bg-gradient-to-b from-slate-600 via-slate-700 to-slate-900'
    }`}>
      {/* Mountain landscape */}
      <div className="absolute bottom-0 left-0 right-0">
        {/* Background mountains */}
        <svg className="absolute bottom-0 w-full h-48" viewBox="0 0 320 192" preserveAspectRatio="none">
          <path d="M0,150 L80,80 L160,120 L240,60 L320,100 L320,192 L0,192 Z" fill="rgba(0,0,0,0.2)" />
          <path d="M0,160 L60,100 L120,140 L200,80 L280,110 L320,90 L320,192 L0,192 Z" fill="rgba(0,0,0,0.15)" />
        </svg>
        
        {/* Foreground mountains */}
        <svg className="absolute bottom-0 w-full h-40" viewBox="0 0 320 160" preserveAspectRatio="none">
          <path d="M0,120 L80,60 L160,100 L240,40 L320,80 L320,160 L0,160 Z" fill="rgba(0,0,0,0.3)" />
        </svg>
      </div>

      {/* Trees */}
      <div className="absolute bottom-16 left-8">
        <Trees className="w-8 h-12 text-green-800 opacity-80" />
      </div>
      <div className="absolute bottom-20 right-12">
        <Trees className="w-6 h-10 text-green-700 opacity-70" />
      </div>
      <div className="absolute bottom-24 left-1/3">
        <Trees className="w-5 h-8 text-green-900 opacity-60" />
      </div>

      {/* Weather elements */}
      <div className="absolute top-6 right-6">
        {weather === 'sunny' && <Sun className="w-12 h-12 text-yellow-300 animate-pulse" />}
        {weather === 'cloudy' && <Cloud className="w-12 h-12 text-white animate-float" />}
        {weather === 'stormy' && (
          <div className="relative">
            <Cloud className="w-12 h-12 text-gray-300" />
            <div className="absolute top-10 left-6 w-px h-8 bg-yellow-300 animate-lightning"></div>
          </div>
        )}
      </div>

      {/* Weather selector */}
      <div className="absolute top-6 left-6 flex flex-col gap-2">
        <button
          onClick={() => setWeather('sunny')}
          className={`w-6 h-6 rounded-full transition-all duration-300 ${
            weather === 'sunny' ? 'bg-yellow-400 scale-125' : 'bg-white/50 hover:scale-110'
          }`}
        />
        <button
          onClick={() => setWeather('cloudy')}
          className={`w-6 h-6 rounded-full transition-all duration-300 ${
            weather === 'cloudy' ? 'bg-gray-400 scale-125' : 'bg-white/50 hover:scale-110'
          }`}
        />
        <button
          onClick={() => setWeather('stormy')}
          className={`w-6 h-6 rounded-full transition-all duration-300 ${
            weather === 'stormy' ? 'bg-slate-600 scale-125' : 'bg-white/50 hover:scale-110'
          }`}
        />
      </div>

      {/* Floating clouds */}
      <div className="absolute top-20 left-1/4 opacity-60">
        <Cloud className="w-8 h-6 text-white animate-float-slow" />
      </div>
      <div className="absolute top-32 right-1/4 opacity-40">
        <Cloud className="w-6 h-4 text-white animate-float-slow" style={{ animationDelay: '2s' }} />
      </div>

      {/* Content panel */}
      <div className="relative z-10 p-6 pt-32">
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
          <div className="text-center mb-6">
            <div className="flex items-center justify-center gap-3 mb-3">
              <Mountain className="w-6 h-6 text-slate-700" />
              <h3 className="text-xl font-bold text-slate-800">بطائق الكترونية</h3>
            </div>
            <div className="text-sm text-slate-600">خدمات في قمة الجبال</div>
          </div>

          {/* Landscape features */}
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-emerald-50 rounded-xl border border-emerald-200">
              <div className="w-4 h-4 bg-emerald-500 rounded-full"></div>
              <span className="text-slate-700 font-medium">فئات متعددة</span>
              <div className="ml-auto">
                <Mountain className="w-4 h-4 text-emerald-600" />
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-3 bg-sky-50 rounded-xl border border-sky-200">
              <div className="w-4 h-4 bg-sky-500 rounded-full"></div>
              <span className="text-slate-700 font-medium">توافق عالمي</span>
              <div className="ml-auto">
                <Cloud className="w-4 h-4 text-sky-600" />
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-xl border border-orange-200">
              <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
              <span className="text-slate-700 font-medium">باقات متنوعة</span>
              <div className="ml-auto">
                <Trees className="w-4 h-4 text-green-600" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mountain adventure button */}
      <div className="absolute bottom-6 left-6 right-6">
        <button className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-3 px-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:from-emerald-700 hover:to-teal-700 transition-all duration-300 shadow-lg">
          <Mountain className="w-4 h-4" />
          <span>المزيد</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); }
          33% { transform: translateY(-10px) translateX(5px); }
          66% { transform: translateY(-5px) translateX(-3px); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(10px); }
        }
        @keyframes lightning {
          0%, 90%, 100% { opacity: 0; }
          5%, 85% { opacity: 1; }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-float-slow { animation: float-slow 8s ease-in-out infinite; }
        .animate-lightning { animation: lightning 2s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default ServiceCard19;