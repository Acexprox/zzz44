import React, { useState } from 'react';
import { Code, Database, Server, ArrowRight, Check } from 'lucide-react';

const ServiceCard3 = () => {
  const [activeTab, setActiveTab] = useState(0);
  const features = [
    { icon: Code, text: 'فئات متعددة' },
    { icon: Database, text: 'توافق عالمي' },
    { icon: Server, text: 'باقات متنوعة' }
  ];

  return (
    <div className="w-80 h-96 bg-slate-900 text-white rounded-2xl overflow-hidden shadow-2xl relative">
      {/* Neon glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-transparent to-purple-500/20 rounded-2xl"></div>
      
      {/* Header with neon text */}
      <div className="relative z-10 p-6 text-center border-b border-slate-700">
        <h3 className="text-2xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
          بطائق الكترونية
        </h3>
        <div className="h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent"></div>
      </div>

      {/* Tab navigation */}
      <div className="p-4">
        <div className="flex gap-2 mb-4">
          {features.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(index)}
              className={`flex-1 py-2 px-3 rounded-lg text-xs font-medium transition-all duration-300 ${
                activeTab === index
                  ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white'
                  : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>

        {/* Feature content */}
        <div className="bg-slate-800 rounded-xl p-4 mb-6">
          <div className="flex items-center gap-3 mb-3">
            {React.createElement(features[activeTab].icon, { 
              className: "w-6 h-6 text-cyan-400" 
            })}
            <span className="font-semibold text-lg">{features[activeTab].text}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-300">
            <Check className="w-4 h-4 text-emerald-400" />
            <span>مدعوم بتقنيات حديثة</span>
          </div>
        </div>
      </div>

      {/* Action button with neon effect */}
      <div className="absolute bottom-6 left-6 right-6">
        <button className="w-full bg-gradient-to-r from-cyan-500 to-purple-500 text-white py-3 px-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:from-cyan-600 hover:to-purple-600 transition-all duration-300 shadow-lg hover:shadow-cyan-500/25">
          <span>المزيد</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Animated corner accents */}
      <div className="absolute top-0 right-0 w-20 h-20">
        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-cyan-500/30 to-transparent rounded-tr-2xl"></div>
      </div>
      <div className="absolute bottom-0 left-0 w-20 h-20">
        <div className="absolute bottom-0 left-0 w-full h-full bg-gradient-to-tr from-purple-500/30 to-transparent rounded-bl-2xl"></div>
      </div>
    </div>
  );
};

export default ServiceCard3;