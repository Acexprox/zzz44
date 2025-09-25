import React, { useState } from 'react';
import { Smartphone, CreditCard, MessageSquare, ArrowRight, CheckCircle } from 'lucide-react';

const ServiceCard1 = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="w-80 h-96 bg-gradient-to-br from-slate-50 to-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 border border-slate-200 overflow-hidden group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Header with floating title */}
      <div className="relative p-6 pb-4">
        <div className="absolute top-4 left-4 w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center">
          <CreditCard className="w-6 h-6 text-white" />
        </div>
        <div className="mr-16">
          <h3 className="text-xl font-bold text-slate-800 mb-2">بطائق الكترونية</h3>
          <div className="w-16 h-1 bg-slate-400 rounded-full"></div>
        </div>
      </div>

      {/* Feature grid */}
      <div className="px-6 space-y-4">
        <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl transition-colors duration-300 hover:bg-slate-100">
          <CheckCircle className="w-5 h-5 text-emerald-600" />
          <span className="text-slate-700 font-medium">فئات متعددة</span>
        </div>
        <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl transition-colors duration-300 hover:bg-slate-100">
          <CheckCircle className="w-5 h-5 text-emerald-600" />
          <span className="text-slate-700 font-medium">توافق عالمي</span>
        </div>
        <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl transition-colors duration-300 hover:bg-slate-100">
          <CheckCircle className="w-5 h-5 text-emerald-600" />
          <span className="text-slate-700 font-medium">باقات متنوعة</span>
        </div>
      </div>

      {/* Action button */}
      <div className="absolute bottom-6 left-6 right-6">
        <button className="w-full bg-slate-800 text-white py-3 px-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-slate-700 transition-colors duration-300">
          <span>المزيد</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Quality icons */}
      <div className="absolute top-6 right-6 flex gap-2">
        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
          <Smartphone className="w-4 h-4 text-blue-600" />
        </div>
        <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
          <MessageSquare className="w-4 h-4 text-emerald-600" />
        </div>
      </div>
    </div>
  );
};

export default ServiceCard1;