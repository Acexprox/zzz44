import React from 'react';
import { Grid3X3, Square, ArrowRight, Sparkles } from 'lucide-react';

const ServiceCard8 = () => {
  return (
    <div className="relative w-80 h-96 bg-white rounded-2xl shadow-2xl overflow-hidden group">
      {/* Isometric grid background */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 320 384">
          <defs>
            <pattern id="isometric" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
              <g transform="skewX(-30)">
                <rect width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1" className="text-slate-600"/>
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#isometric)" />
        </svg>
      </div>

      {/* 3D isometric blocks */}
      <div className="absolute top-6 right-6 flex flex-col gap-2">
        <div className="relative">
          <div className="w-8 h-8 bg-gradient-to-br from-violet-400 to-purple-500 transform skew-y-12 skew-x-12"></div>
          <div className="absolute top-0 left-0 w-8 h-8 bg-gradient-to-br from-violet-300 to-purple-400 transform -skew-x-12"></div>
          <div className="absolute top-0 left-0 w-8 h-8 bg-gradient-to-br from-violet-500 to-purple-600 transform -skew-y-12"></div>
        </div>
        <div className="relative ml-4">
          <div className="w-6 h-6 bg-gradient-to-br from-emerald-400 to-teal-500 transform skew-y-12 skew-x-12"></div>
          <div className="absolute top-0 left-0 w-6 h-6 bg-gradient-to-br from-emerald-300 to-teal-400 transform -skew-x-12"></div>
          <div className="absolute top-0 left-0 w-6 h-6 bg-gradient-to-br from-emerald-500 to-teal-600 transform -skew-y-12"></div>
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 p-6 pt-20">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl mb-4 shadow-lg group-hover:scale-110 transition-transform duration-500">
            <Grid3X3 className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-slate-800">بطائق الكترونية</h3>
        </div>

        {/* Isometric feature blocks */}
        <div className="space-y-4">
          <div className="relative group/item">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-xl border border-blue-200 group-hover/item:shadow-lg transition-all duration-300">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 bg-gradient-to-br from-blue-400 to-indigo-500 transform rotate-45"></div>
                <span className="text-slate-700 font-medium">فئات متعددة</span>
              </div>
            </div>
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-blue-300 transform rotate-45 opacity-60 group-hover/item:opacity-100 transition-opacity duration-300"></div>
          </div>

          <div className="relative group/item ml-4">
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-4 rounded-xl border border-emerald-200 group-hover/item:shadow-lg transition-all duration-300">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full"></div>
                <span className="text-slate-700 font-medium">توافق عالمي</span>
              </div>
            </div>
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-300 rounded-full opacity-60 group-hover/item:opacity-100 transition-opacity duration-300"></div>
          </div>

          <div className="relative group/item">
            <div className="bg-gradient-to-br from-purple-50 to-violet-50 p-4 rounded-xl border border-purple-200 group-hover/item:shadow-lg transition-all duration-300">
              <div className="flex items-center gap-3">
                <Square className="w-4 h-4 text-purple-500 fill-current" />
                <span className="text-slate-700 font-medium">باقات متنوعة</span>
              </div>
            </div>
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-purple-300 opacity-60 group-hover/item:opacity-100 transition-opacity duration-300"></div>
          </div>
        </div>
      </div>

      {/* Action button */}
      <div className="absolute bottom-6 left-6 right-6">
        <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 px-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 group-hover:scale-105 shadow-lg">
          <span>المزيد</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default ServiceCard8;