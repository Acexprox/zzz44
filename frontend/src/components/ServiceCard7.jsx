import React, { useState } from 'react';
import { FileText, Layers2, Package, ArrowRight, ChevronDown } from 'lucide-react';

const ServiceCard7 = () => {
  const [expandedItem, setExpandedItem] = useState(null);

  const features = [
    { id: 1, title: 'فئات متعددة', desc: 'مالية، العاب، تسوق', icon: FileText },
    { id: 2, title: 'توافق عالمي', desc: 'منصات، تطبيقات، مواقع', icon: Layers2 },
    { id: 3, title: 'باقات متنوعة', desc: 'خيارات مرنة للجميع', icon: Package }
  ];

  return (
    <div className="w-80 h-96 bg-gradient-to-b from-orange-50 to-red-50 rounded-2xl shadow-xl border border-orange-200 overflow-hidden">
      {/* Header with paper fold effect */}
      <div className="relative bg-gradient-to-r from-orange-500 to-red-500 p-6">
        <div className="absolute top-0 right-0 w-8 h-8 bg-orange-50 transform rotate-45 translate-x-4 -translate-y-4"></div>
        <h3 className="text-xl font-bold text-white mb-2">بطائق الكترونية</h3>
        <div className="w-16 h-1 bg-white/50 rounded-full"></div>
      </div>

      {/* Expandable feature list */}
      <div className="p-6 space-y-3">
        {features.map((feature) => (
          <div key={feature.id} className="border border-orange-200 rounded-lg overflow-hidden bg-white shadow-sm">
            <button
              onClick={() => setExpandedItem(expandedItem === feature.id ? null : feature.id)}
              className="w-full p-4 flex items-center justify-between hover:bg-orange-50 transition-colors duration-300"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-red-400 rounded-lg flex items-center justify-center">
                  <feature.icon className="w-4 h-4 text-white" />
                </div>
                <span className="font-medium text-slate-700">{feature.title}</span>
              </div>
              <ChevronDown 
                className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${
                  expandedItem === feature.id ? 'rotate-180' : ''
                }`} 
              />
            </button>
            
            <div className={`overflow-hidden transition-all duration-300 ${
              expandedItem === feature.id ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'
            }`}>
              <div className="p-4 pt-0 text-sm text-slate-600 bg-orange-25">
                {feature.desc}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Action button */}
      <div className="absolute bottom-6 left-6 right-6">
        <button className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 px-4 rounded-lg font-semibold flex items-center justify-center gap-2 hover:from-orange-600 hover:to-red-600 transition-all duration-300 shadow-lg hover:shadow-xl">
          <span>المزيد</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default ServiceCard7;