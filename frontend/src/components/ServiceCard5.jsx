import React, { useState } from 'react';
import { Layers, Box, Package, ArrowRight, Star } from 'lucide-react';

const ServiceCard5 = () => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="relative w-80 h-96 perspective-1000">
      <div 
        className={`relative w-full h-full transform transition-transform duration-700 preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}
        onClick={() => setIsFlipped(!isFlipped)}
      >
        {/* Front face */}
        <div className="absolute inset-0 backface-hidden bg-gradient-to-br from-emerald-600 to-teal-600 rounded-3xl shadow-2xl cursor-pointer">
          <div className="p-6 h-full flex flex-col">
            {/* 3D layered header */}
            <div className="relative mb-8">
              <div className="absolute inset-0 bg-white/20 rounded-2xl transform translate-x-2 translate-y-2"></div>
              <div className="absolute inset-0 bg-white/30 rounded-2xl transform translate-x-1 translate-y-1"></div>
              <div className="relative bg-white/40 rounded-2xl p-4 backdrop-blur-sm">
                <h3 className="text-xl font-bold text-white text-center">بطائق الكترونية</h3>
              </div>
            </div>

            {/* Stacked feature cards */}
            <div className="space-y-3 flex-1">
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 flex items-center gap-3 transform hover:translate-x-2 transition-transform duration-300">
                <Layers className="w-6 h-6 text-white" />
                <span className="text-white font-medium">فئات متعددة</span>
              </div>
              
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 flex items-center gap-3 transform hover:translate-x-2 transition-transform duration-300 ml-4">
                <Box className="w-6 h-6 text-white" />
                <span className="text-white font-medium">توافق عالمي</span>
              </div>
              
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 flex items-center gap-3 transform hover:translate-x-2 transition-transform duration-300 ml-8">
                <Package className="w-6 h-6 text-white" />
                <span className="text-white font-medium">باقات متنوعة</span>
              </div>
            </div>

            <div className="text-center text-white/80 text-sm mt-4">
              انقر للمزيد من التفاصيل
            </div>
          </div>
        </div>

        {/* Back face */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-3xl shadow-2xl cursor-pointer">
          <div className="p-6 h-full flex flex-col">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-white/20 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">مميزات إضافية</h3>
            </div>

            <div className="space-y-3 flex-1">
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
                <p className="text-white text-sm">دعم جميع العملات الرقمية</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
                <p className="text-white text-sm">حماية متقدمة للمعاملات</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
                <p className="text-white text-sm">واجهة سهلة الاستخدام</p>
              </div>
            </div>

            <button className="w-full bg-white/20 text-white py-3 px-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-white/30 transition-colors duration-300 backdrop-blur-sm">
              <span>المزيد</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  );
};

export default ServiceCard5;