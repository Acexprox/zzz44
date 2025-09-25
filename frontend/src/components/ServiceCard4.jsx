import React from 'react';
import { Hexagon, Triangle, Circle, ArrowRight } from 'lucide-react';

const ServiceCard4 = () => {
  return (
    <div className="relative w-80 h-96 bg-white rounded-3xl shadow-xl overflow-hidden group hover:shadow-2xl transition-all duration-500">
      {/* Geometric background pattern */}
      <div className="absolute inset-0">
        <svg className="w-full h-full opacity-10" viewBox="0 0 320 384">
          <defs>
            <pattern id="geometric" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <polygon points="20,5 35,15 35,25 20,35 5,25 5,15" fill="currentColor" className="text-slate-600"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#geometric)" />
        </svg>
      </div>

      {/* Floating shapes */}
      <div className="absolute top-6 right-6 w-16 h-16 bg-gradient-to-br from-orange-400 to-red-400 rounded-2xl rotate-12 group-hover:rotate-45 transition-transform duration-700 flex items-center justify-center">
        <Hexagon className="w-8 h-8 text-white" />
      </div>
      
      <div className="absolute top-20 left-6 w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-400 rounded-full group-hover:scale-110 transition-transform duration-500 flex items-center justify-center">
        <Circle className="w-6 h-6 text-white" />
      </div>

      {/* Content area */}
      <div className="relative z-10 p-6 pt-24">
        <h3 className="text-2xl font-bold text-slate-800 mb-6 text-center">بطائق الكترونية</h3>
        
        {/* Feature blocks with geometric design */}
        <div className="space-y-4">
          <div className="relative p-4 bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl border-r-4 border-orange-400">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-orange-400 transform rotate-45"></div>
              <span className="text-slate-700 font-medium">فئات متعددة</span>
            </div>
          </div>
          
          <div className="relative p-4 bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl border-r-4 border-emerald-400">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-emerald-400 rounded-full"></div>
              <span className="text-slate-700 font-medium">توافق عالمي</span>
            </div>
          </div>
          
          <div className="relative p-4 bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl border-r-4 border-blue-400">
            <div className="flex items-center gap-3">
              <Triangle className="w-6 h-6 text-blue-400 fill-current" />
              <span className="text-slate-700 font-medium">باقات متنوعة</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action button */}
      <div className="absolute bottom-6 left-6 right-6">
        <button className="w-full bg-gradient-to-r from-slate-800 to-slate-700 text-white py-3 px-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:from-slate-700 hover:to-slate-600 transition-all duration-300 group-hover:scale-105">
          <span>المزيد</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default ServiceCard4;