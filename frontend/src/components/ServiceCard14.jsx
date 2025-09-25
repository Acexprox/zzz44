import React, { useState } from 'react';
import { CreditCard, Bookmark, Library, ArrowRight, Quote, Shield, Zap, Star, Award, ChevronDown, FileText, Layers2, Package } from 'lucide-react';

const ServiceCard14 = () => {
  const [expandedItem, setExpandedItem] = useState(null);
  const features = [
    { id: 1, title: 'فئات متعددة', desc: 'مالية، العاب، تسوق', icon: FileText },
    { id: 2, title: 'توافق عالمي', desc: 'منصات، تطبيقات، مواقع', icon: Layers2 },
    { id: 3, title: 'باقات متنوعة', desc: 'خيارات مرنة للجميع', icon: Package }
  ];

  return (
    <>
      <style jsx>{`
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
        
        .animate-fade-in-delayed-1 {
          animation: orbitIn 0.6s ease-out 1s forwards;
        }
        
        .animate-fade-in-delayed-2 {
          animation: orbitIn 0.6s ease-out 2s forwards;
        }
        
        .animate-fade-in-delayed-3 {
          animation: orbitIn 0.6s ease-out 3s forwards;
        }
        
        .animate-fade-in-delayed-4 {
          animation: orbitIn 0.6s ease-out 4s forwards;
        }
        
        .animate-dot-appear-1 {
          animation: dotAppear 0.3s ease-out 1s forwards;
        }
        
        .animate-dot-appear-2 {
          animation: dotAppear 0.3s ease-out 2s forwards;
        }
        
        .animate-dot-appear-3 {
          animation: dotAppear 0.3s ease-out 3s forwards;
        }
        
        .animate-dot-appear-4 {
          animation: dotAppear 0.3s ease-out 4s forwards;
        }
        
        .animate-dot-appear-5 {
          animation: dotAppear 0.3s ease-out 5s forwards;
        }
        
        .animate-line-progress {
          animation: lineProgress 4s ease-out 1s forwards;
        }
        
        .hover\\:rotate-360:hover {
          transform: scale(1.25) rotate(360deg);
        }
        
        .download-style-btn {
          position: relative;
          background: linear-gradient(#ffffff 30%, #ffffff 30%, #d6d6d6) !important;
          border: 2px solid #ffffff !important;
          transition: 0.3s !important;
          box-shadow: 0 4.8px 4.8px rgb(18 18 18 / 35%) !important;
          color: grey !important;
          cursor: pointer !important;
        }
        
        .download-style-btn::before {
          content: "" !important;
          width: 125% !important;
          height: 125% !important;
          background: rgb(224, 224, 224) !important;
          box-shadow: 0 3.2px 3.2px inset #808080 !important;
          position: absolute !important;
          left: -12% !important;
          top: -12% !important;
          z-index: -1 !important;
          border-radius: inherit !important;
          transition: 0.3s !important;
        }
        
        .download-style-btn:focus {
          outline: none !important;
          box-shadow: 0 8px 4.8px rgb(18 18 18 / 35%) !important;
          background: linear-gradient(0deg, #ffffff 30%, #ffffff 30%, #d6d6d6) !important;
          color: #00ff88 !important;
        }
        
        .download-style-btn:focus::before {
          box-shadow: 
            0 0 0 2px #00ff88 inset,
            0 0 8px #00ff88 inset,
            0 0 12px rgba(0, 255, 136, 0.4) inset !important;
        }
        
        .download-style-btn:active {
          color: #00ff44 !important;
        }
        
        .download-style-btn:active::before {
          box-shadow: 
            0 0 0 2px #00ff44 inset,
            0 0 12px #00ff44 inset,
            0 0 20px rgba(0, 255, 68, 0.8) inset !important;
        }
        
        @keyframes orbitIn {
          0% { 
            opacity: 0; 
            transform: translateY(20px) scale(0); 
          }
          100% { 
            opacity: 1; 
            transform: translateY(0) scale(1); 
          }
        }
        
        @keyframes dotAppear {
          0% { 
            opacity: 0; 
            transform: scale(0); 
          }
          100% { 
            opacity: 1; 
            transform: scale(1); 
          }
        }
        
        @keyframes lineProgress {
          0% { 
            width: 0%; 
          }
          100% { 
            width: 100%; 
          }
        }
      `}</style>
      <div className="relative w-80 h-[540px] bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl overflow-hidden shadow-xl border-2 border-amber-200">
      {/* Book spine */}
      <div className="absolute left-0 top-0 bottom-0 w-4 bg-gradient-to-b from-amber-600 to-orange-700 flex flex-col items-center justify-center gap-2">
        <div className="w-2 h-1 bg-amber-200 rounded-full"></div>
        <div className="w-2 h-1 bg-amber-200 rounded-full"></div>
        <div className="w-2 h-1 bg-amber-200 rounded-full"></div>
      </div>

      {/* Book pages texture */}
      <div className="absolute inset-0 ml-4 opacity-20">
        <svg className="w-full h-full" viewBox="0 0 312 384">
          {Array.from({ length: 20 }).map((_, i) => (
            <line 
              key={i} 
              x1="0" 
              y1={20 + i * 18} 
              x2="312" 
              y2={20 + i * 18} 
              stroke="currentColor" 
              strokeWidth="1" 
              className="text-amber-300"
            />
          ))}
        </svg>
      </div>

      {/* Bookmark ribbon */}
      <div className="absolute top-1 right-14 w-2 h-14 bg-gradient-to-b from-red-500 to-red-600 shadow-lg" style={{animation: 'blink 1s step-end infinite'}}>
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-1 border-r-1 border-t-3 border-l-transparent border-r-transparent border-t-red-600"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 p-6 pl-8 pr-8">
        {/* Book header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-3">
            <CreditCard className="w-6 h-6 text-amber-700" />
            <h3 className="text-xl font-bold text-amber-900">بطائق الكترونية</h3>
          </div>
          <div className="h-px bg-amber-300"></div>
        </div>

        {/* Accordion content */}
        <div className="relative bg-white/80 rounded-xl p-4 shadow-inner border border-amber-200 min-h-56">
          {/* Quote marks */}
          <Quote className="w-6 h-6 text-amber-400 mb-3" />
          
          {/* Accordion feature list */}
          <div className="space-y-3">
            {features.map((feature) => (
              <div key={feature.id} className="border border-amber-200 rounded-lg overflow-hidden bg-white/90 shadow-sm">
                <button
                  onClick={() => setExpandedItem(expandedItem === feature.id ? null : feature.id)}
                  className="w-full p-3 flex items-center justify-between hover:bg-amber-50 transition-colors duration-300"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 bg-gradient-to-br from-amber-400 to-orange-400 rounded-lg flex items-center justify-center">
                      <feature.icon className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-black text-slate-700 text-sm">{feature.title}</span>
                  </div>
                  <ChevronDown 
                    className={`w-4 h-4 text-amber-600 transition-transform duration-300 ${
                      expandedItem === feature.id ? 'rotate-180' : ''
                    }`} 
                  />
                </button>
                
                <div className={`overflow-hidden transition-all duration-300 ${
                  expandedItem === feature.id ? 'max-h-16 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  <div className="p-3 pt-0 text-xs text-slate-600 bg-amber-25">
                    {feature.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Decorative line */}
          <div className="flex items-center gap-2 mt-4">
            <div className="flex-1 h-px bg-amber-200"></div>
            <Library className="w-4 h-4 text-amber-500" />
            <div className="flex-1 h-px bg-amber-200"></div>
          </div>
        </div>
      </div>

      {/* Subtle progress - copied from StyledCard4 */}
      <div className="absolute left-8 right-8 h-5" style={{ bottom: '52px' }}>
        <div className="flex justify-between mb-2">
          <div className="w-1.5 h-1.5 bg-gray-300 rounded-full opacity-0 animate-dot-appear-1"></div>
          <div className="w-1.5 h-1.5 bg-gray-300 rounded-full opacity-0 animate-dot-appear-2"></div>
          <div className="w-1.5 h-1.5 bg-gray-300 rounded-full opacity-0 animate-dot-appear-3"></div>
          <div className="w-1.5 h-1.5 bg-gray-300 rounded-full opacity-0 animate-dot-appear-4"></div>
          <div className="w-1.5 h-1.5 bg-gray-300 rounded-full opacity-0 animate-dot-appear-5"></div>
        </div>
        <div className="h-0.5 bg-gray-200 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-red-400 to-yellow-400 w-0 rounded-full animate-line-progress"></div>
        </div>
      </div>

      {/* Read more button */}
      <div className="absolute bottom-24 left-8 right-6 flex justify-center">
        <button className="py-2 px-3 rounded-lg font-semibold flex items-center justify-center gap-1 transition-all duration-300 text-sm download-style-btn">
          <span>المزيد</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      {/* Orbital icons - copied from StyledCard4 */}
      <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-64 h-12 flex justify-between items-center">
        <div className="flex flex-col items-center gap-1 opacity-0 animate-fade-in-delayed-1">
          <div className="flex items-center justify-center transition-all duration-300 hover:scale-125 hover:rotate-360 text-red-500">
            <Award size={14} />
          </div>
          <span className="text-amber-900 text-xs font-semibold">جودة</span>
        </div>
        <div className="flex flex-col items-center gap-1 opacity-0 animate-fade-in-delayed-2">
          <div className="flex items-center justify-center transition-all duration-300 hover:scale-125 hover:rotate-360 text-blue-500">
            <Star size={14} />
          </div>
          <span className="text-amber-900 text-xs font-semibold">ثقة</span>
        </div>
        <div className="flex flex-col items-center gap-1 opacity-0 animate-fade-in-delayed-3">
          <div className="flex items-center justify-center transition-all duration-300 hover:scale-125 hover:rotate-360 text-orange-500">
            <Zap size={14} />
          </div>
          <span className="text-amber-900 text-xs font-semibold">سرعة</span>
        </div>
        <div className="flex flex-col items-center gap-1 opacity-0 animate-fade-in-delayed-4">
          <div className="flex items-center justify-center transition-all duration-300 hover:scale-125 hover:rotate-360 text-green-500">
            <Shield size={14} />
          </div>
          <span className="text-amber-900 text-xs font-semibold">أمان</span>
        </div>
      </div>
    </div>
    </>
  );
};

export default ServiceCard14;