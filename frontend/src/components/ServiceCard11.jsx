import React, { useState } from 'react';
import { Music, Headphones, Play, ArrowRight, Volume2 } from 'lucide-react';

const ServiceCard11 = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="relative w-80 h-96 bg-gradient-to-br from-pink-100 to-violet-100 rounded-3xl overflow-hidden shadow-xl border border-pink-200">
      {/* Sound wave visualization */}
      <div className="absolute inset-0 flex items-center justify-center opacity-30">
        <div className="flex items-center gap-1">
          {Array.from({ length: 40 }).map((_, i) => (
            <div
              key={i}
              className={`bg-gradient-to-t from-pink-400 to-violet-400 w-1 rounded-full transition-all duration-500 ${
                isPlaying ? 'animate-bounce' : ''
              }`}
              style={{ 
                height: `${Math.random() * 60 + 20}px`,
                animationDelay: `${i * 0.05}s`
              }}
            />
          ))}
        </div>
      </div>

      {/* Vinyl record design */}
      <div className="absolute top-4 right-4 w-20 h-20">
        <div className={`w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 rounded-full border-4 border-pink-400 transition-transform duration-1000 ${isPlaying ? 'animate-spin' : ''}`}>
          <div className="absolute inset-4 bg-gradient-to-br from-pink-400 to-violet-500 rounded-full">
            <div className="absolute inset-2 bg-slate-900 rounded-full flex items-center justify-center">
              <Music className="w-4 h-4 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 p-6 pt-28">
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-slate-800 mb-2">بطائق الكترونية</h3>
          <div className="flex items-center justify-center gap-2 text-pink-600">
            <Volume2 className="w-4 h-4" />
            <div className="h-px bg-pink-400 w-12"></div>
            <Volume2 className="w-4 h-4" />
          </div>
        </div>

        {/* Audio tracks */}
        <div className="space-y-3">
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-3 border border-pink-200">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full flex items-center justify-center">
                <Play className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <div className="text-slate-700 font-medium">فئات متعددة</div>
                <div className="text-slate-500 text-xs">Track 01</div>
              </div>
              <div className="flex gap-1">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="w-1 h-4 bg-pink-300 rounded-full animate-pulse" style={{ animationDelay: `${i * 0.1}s` }} />
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-3 border border-violet-200">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-violet-400 to-purple-500 rounded-full flex items-center justify-center">
                <Headphones className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <div className="text-slate-700 font-medium">توافق عالمي</div>
                <div className="text-slate-500 text-xs">Track 02</div>
              </div>
              <div className="flex gap-1">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="w-1 h-3 bg-violet-300 rounded-full animate-pulse" style={{ animationDelay: `${i * 0.15}s` }} />
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-3 border border-pink-200">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-rose-400 to-pink-500 rounded-full flex items-center justify-center">
                <Music className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <div className="text-slate-700 font-medium">باقات متنوعة</div>
                <div className="text-slate-500 text-xs">Track 03</div>
              </div>
              <div className="flex gap-1">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div key={i} className="w-1 h-2 bg-rose-300 rounded-full animate-pulse" style={{ animationDelay: `${i * 0.08}s` }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Play/Stop button */}
      <div className="absolute bottom-6 left-6 right-6">
        <button 
          onClick={() => setIsPlaying(!isPlaying)}
          className="w-full bg-gradient-to-r from-pink-500 to-violet-500 text-white py-3 px-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:from-pink-600 hover:to-violet-600 transition-all duration-300 shadow-lg"
        >
          <span>المزيد</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default ServiceCard11;