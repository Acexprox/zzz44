import React, { useState } from 'react';
import { Palette, Brush, Sparkles, ArrowRight, ColorWheel } from 'lucide-react';

const ServiceCard13 = () => {
  const [selectedColor, setSelectedColor] = useState('purple');
  const colors = [
    { name: 'purple', bg: 'from-purple-500 to-violet-600', accent: 'purple-400' },
    { name: 'blue', bg: 'from-blue-500 to-indigo-600', accent: 'blue-400' },
    { name: 'green', bg: 'from-emerald-500 to-teal-600', accent: 'emerald-400' }
  ];

  const currentColor = colors.find(c => c.name === selectedColor);

  return (
    <div className={`relative w-80 h-96 bg-gradient-to-br ${currentColor.bg} rounded-3xl overflow-hidden shadow-2xl transition-all duration-700`}>
      {/* Paint splashes */}
      <div className="absolute inset-0">
        <div className="absolute top-12 right-12 w-16 h-16 bg-white/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 left-8 w-12 h-12 bg-white/15 rounded-full blur-lg animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-8 h-8 bg-white/25 rounded-full blur-md animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Color palette selector */}
      <div className="absolute top-6 right-6 flex gap-2">
        {colors.map((color, index) => (
          <button
            key={color.name}
            onClick={() => setSelectedColor(color.name)}
            className={`w-6 h-6 bg-gradient-to-br ${color.bg} rounded-full border-2 transition-all duration-300 ${
              selectedColor === color.name ? 'border-white scale-125' : 'border-white/50 hover:scale-110'
            }`}
          />
        ))}
      </div>

      {/* Artist's easel */}
      <div className="absolute top-6 left-6 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl border border-white/30 flex items-center justify-center">
        <Palette className="w-6 h-6 text-white" />
      </div>

      {/* Content */}
      <div className="relative z-10 p-6 pt-20 text-white">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold mb-2">بطائق الكترونية</h3>
          <div className="flex items-center justify-center gap-2">
            <Brush className="w-4 h-4" />
            <div className="h-px bg-white/50 w-12"></div>
            <Sparkles className="w-4 h-4" />
          </div>
        </div>

        {/* Paint strokes as features */}
        <div className="space-y-4">
          <div className="relative">
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 border border-white/30 transform hover:scale-105 transition-transform duration-300">
              <div className="flex items-center gap-3">
                <div className="w-3 h-8 bg-white/80 rounded-full transform -rotate-12"></div>
                <span className="font-medium">فئات متعددة</span>
              </div>
            </div>
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-white/30 rounded-full blur-sm"></div>
          </div>

          <div className="relative ml-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 border border-white/30 transform hover:scale-105 transition-transform duration-300">
              <div className="flex items-center gap-3">
                <div className="w-8 h-3 bg-white/80 rounded-full transform rotate-12"></div>
                <span className="font-medium">توافق عالمي</span>
              </div>
            </div>
            <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-white/30 rounded-full blur-sm"></div>
          </div>

          <div className="relative">
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 border border-white/30 transform hover:scale-105 transition-transform duration-300">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-white/80 rounded-full"></div>
                <span className="font-medium">باقات متنوعة</span>
              </div>
            </div>
            <div className="absolute -top-3 -left-3 w-5 h-5 bg-white/30 transform rotate-45 blur-sm"></div>
          </div>
        </div>
      </div>

      {/* Paint brush button */}
      <div className="absolute bottom-6 left-6 right-6">
        <button className="w-full bg-white/20 backdrop-blur-sm text-white py-3 px-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-white/30 transition-all duration-300 border border-white/30">
          <Brush className="w-4 h-4" />
          <span>المزيد</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Paint drops animation */}
      <div className="absolute top-16 left-1/2 transform -translate-x-1/2">
        <div className="w-2 h-2 bg-white/60 rounded-full animate-drop"></div>
      </div>
      <div className="absolute top-20 left-1/3 transform -translate-x-1/2">
        <div className="w-1 h-1 bg-white/40 rounded-full animate-drop" style={{ animationDelay: '0.5s' }}></div>
      </div>
      <div className="absolute top-24 left-2/3 transform -translate-x-1/2">
        <div className="w-1.5 h-1.5 bg-white/50 rounded-full animate-drop" style={{ animationDelay: '1s' }}></div>
      </div>

      <style jsx>{`
        @keyframes drop {
          0% { transform: translateY(0) scale(1); opacity: 0.8; }
          50% { transform: translateY(100px) scale(0.8); opacity: 0.6; }
          100% { transform: translateY(200px) scale(0.5); opacity: 0; }
        }
        .animate-drop {
          animation: drop 3s ease-in infinite;
        }
      `}</style>
    </div>
  );
};

export default ServiceCard13;