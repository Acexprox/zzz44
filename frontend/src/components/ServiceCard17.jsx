import React, { useState } from 'react';
import { Clock, Timer, Hourglass, ArrowRight, RotateCcw } from 'lucide-react';

const ServiceCard17 = () => {
  const [time, setTime] = useState(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-80 h-96 bg-gradient-to-br from-slate-100 to-gray-200 rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-300">
      {/* Clock mechanism background */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 320 384">
          <defs>
            <pattern id="gears" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <g transform="translate(30, 30)">
                <circle cx="0" cy="0" r="25" fill="none" stroke="currentColor" strokeWidth="2" className="text-slate-600"/>
                <circle cx="0" cy="0" r="20" fill="none" stroke="currentColor" strokeWidth="1" className="text-slate-500"/>
                {Array.from({ length: 8 }).map((_, i) => (
                  <line
                    key={i}
                    x1="0" y1="-22"
                    x2="0" y2="-18"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-slate-600"
                    transform={`rotate(${i * 45})`}
                  />
                ))}
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#gears)" />
        </svg>
      </div>

      {/* Rotating gears */}
      <div className="absolute top-8 right-8">
        <div className="w-16 h-16 border-4 border-slate-400 rounded-full animate-spin-slow flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-slate-600 rounded-full"></div>
        </div>
      </div>
      
      <div className="absolute top-16 left-8">
        <div className="w-12 h-12 border-3 border-slate-500 rounded-full animate-reverse-spin flex items-center justify-center">
          <div className="w-6 h-6 border-2 border-slate-700 rounded-full"></div>
        </div>
      </div>

      {/* Main clock face */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32">
        <div className="relative w-full h-full bg-white rounded-full border-4 border-slate-600 shadow-inner">
          {/* Clock numbers */}
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-6 h-6 flex items-center justify-center text-slate-700 font-bold text-sm"
              style={{
                top: '10px',
                left: '50%',
                transform: `translateX(-50%) rotate(${i * 30}deg) translateY(40px) rotate(${-i * 30}deg)`
              }}
            >
              {i === 0 ? 12 : i}
            </div>
          ))}
          
          {/* Clock hands */}
          <div className="absolute inset-0 flex items-center justify-center">
            {/* Hour hand */}
            <div 
              className="absolute w-1 h-8 bg-slate-700 rounded-full origin-bottom"
              style={{ 
                transform: `rotate(${(time.getHours() % 12) * 30 + time.getMinutes() * 0.5}deg) translateY(-50%)`
              }}
            />
            {/* Minute hand */}
            <div 
              className="absolute w-0.5 h-12 bg-slate-600 rounded-full origin-bottom"
              style={{ 
                transform: `rotate(${time.getMinutes() * 6}deg) translateY(-50%)`
              }}
            />
            {/* Second hand */}
            <div 
              className="absolute w-0.5 h-12 bg-red-500 rounded-full origin-bottom"
              style={{ 
                transform: `rotate(${time.getSeconds() * 6}deg) translateY(-50%)`
              }}
            />
            {/* Center dot */}
            <div className="w-2 h-2 bg-slate-800 rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 p-6 pt-48">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-slate-300">
          <div className="text-center mb-4">
            <h3 className="text-xl font-bold text-slate-800 mb-2">بطائق الكترونية</h3>
            <div className="flex items-center justify-center gap-2 text-slate-600">
              <Clock className="w-4 h-4" />
              <div className="text-sm font-mono">{time.toLocaleTimeString()}</div>
            </div>
          </div>

          {/* Time-based features */}
          <div className="space-y-2">
            <div className="flex items-center gap-3 p-2 bg-slate-50 rounded-lg">
              <Timer className="w-4 h-4 text-slate-600" />
              <span className="text-sm text-slate-700">فئات متعددة</span>
              <div className="ml-auto text-xs text-slate-500">24/7</div>
            </div>
            
            <div className="flex items-center gap-3 p-2 bg-slate-50 rounded-lg">
              <Hourglass className="w-4 h-4 text-slate-600" />
              <span className="text-sm text-slate-700">توافق عالمي</span>
              <div className="ml-auto text-xs text-slate-500">Real-time</div>
            </div>
            
            <div className="flex items-center gap-3 p-2 bg-slate-50 rounded-lg">
              <RotateCcw className="w-4 h-4 text-slate-600" />
              <span className="text-sm text-slate-700">باقات متنوعة</span>
              <div className="ml-auto text-xs text-slate-500">Always</div>
            </div>
          </div>
        </div>
      </div>

      {/* Timeless button */}
      <div className="absolute bottom-6 left-6 right-6">
        <button className="w-full bg-gradient-to-r from-slate-600 to-slate-700 text-white py-3 px-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:from-slate-700 hover:to-slate-800 transition-all duration-300 shadow-lg">
          <span>المزيد</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <style jsx>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes reverse-spin {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
        .animate-reverse-spin {
          animation: reverse-spin 6s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default ServiceCard17;