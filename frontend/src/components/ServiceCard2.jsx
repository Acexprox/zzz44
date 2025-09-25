import React from 'react';
import { Shield, Zap, Award, Users, ArrowRight, Sparkles } from 'lucide-react';

const ServiceCard2 = () => {
  return (
    <div className="relative w-80 h-96 overflow-hidden">
      {/* Main card with glass morphism */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-white/10 backdrop-blur-xl rounded-3xl border border-white/30 shadow-2xl">
        {/* Animated background shapes */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-400/30 to-purple-400/30 rounded-full blur-2xl transform translate-x-8 -translate-y-8"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-emerald-400/30 to-cyan-400/30 rounded-full blur-xl transform -translate-x-4 translate-y-4"></div>
        
        {/* Header */}
        <div className="p-6 text-center relative z-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl mb-4 shadow-lg">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-slate-800 mb-2">بطائق الكترونية</h3>
        </div>

        {/* Features with floating effect */}
        <div className="px-6 space-y-3 relative z-10">
          <div className="flex items-center gap-4 p-3 bg-white/50 rounded-xl backdrop-blur-sm border border-white/40">
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="text-slate-700 font-medium">أمان متطور</span>
          </div>
          
          <div className="flex items-center gap-4 p-3 bg-white/50 rounded-xl backdrop-blur-sm border border-white/40">
            <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="text-slate-700 font-medium">سرعة فائقة</span>
          </div>
          
          <div className="flex items-center gap-4 p-3 bg-white/50 rounded-xl backdrop-blur-sm border border-white/40">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Award className="w-4 h-4 text-white" />
            </div>
            <span className="text-slate-700 font-medium">جودة عالية</span>
          </div>
        </div>

        {/* Action button */}
        <div className="absolute bottom-6 left-6 right-6">
          <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 px-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl">
            <span>المزيد</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard2;