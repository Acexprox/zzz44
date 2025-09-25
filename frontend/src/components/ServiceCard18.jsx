import React, { useState } from 'react';
import { Gem, Diamond, Sparkles, ArrowRight, Crown } from 'lucide-react';

const ServiceCard18 = () => {
  const [currentFacet, setCurrentFacet] = useState(0);
  const facets = ['فئات متعددة', 'توافق عالمي', 'باقات متنوعة'];

  return (
    <div className="relative w-80 h-96 bg-gradient-to-br from-gray-900 via-slate-800 to-black rounded-3xl overflow-hidden shadow-2xl">
      {/* Diamond light reflections */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-2 h-20 bg-gradient-to-b from-transparent via-white to-transparent opacity-30 transform rotate-45 animate-shimmer"></div>
        <div className="absolute top-1/2 right-1/3 w-1 h-16 bg-gradient-to-b from-transparent via-blue-300 to-transparent opacity-40 transform -rotate-12 animate-shimmer" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-1/3 left-1/2 w-3 h-12 bg-gradient-to-b from-transparent via-purple-300 to-transparent opacity-25 transform rotate-12 animate-shimmer" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Luxury crystal structure */}
      <div className="absolute top-8 left-1/2 transform -translate-x-1/2">
        <div className="relative w-20 h-20">
          {/* Main diamond */}
          <div className="absolute inset-0 bg-gradient-to-br from-white via-blue-100 to-purple-100 transform rotate-45 rounded-lg shadow-2xl border border-white/30">
            <div className="absolute inset-2 bg-gradient-to-br from-transparent to-white/20 rounded"></div>
            <div className="absolute top-0 left-1/2 w-px h-full bg-white/50 transform -translate-x-1/2"></div>
            <div className="absolute top-1/2 left-0 w-full h-px bg-white/50 transform -translate-y-1/2"></div>
          </div>
          
          {/* Surrounding gems */}
          <div className="absolute -top-2 -left-2 w-4 h-4 bg-gradient-to-br from-emerald-400 to-emerald-600 transform rotate-45 rounded shadow-lg animate-float-1"></div>
          <div className="absolute -top-2 -right-2 w-3 h-3 bg-gradient-to-br from-ruby-400 to-red-600 transform rotate-45 rounded shadow-lg animate-float-2"></div>
          <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-gradient-to-br from-amber-400 to-yellow-600 transform rotate-45 rounded shadow-lg animate-float-3"></div>
          <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-gradient-to-br from-sapphire-400 to-blue-600 transform rotate-45 rounded shadow-lg animate-float-1" style={{ animationDelay: '1s' }}></div>
        </div>
      </div>

      {/* Luxury content */}
      <div className="relative z-10 p-6 pt-32 text-white">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold mb-3 bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent">
            بطائق الكترونية
          </h3>
          <div className="flex items-center justify-center gap-2">
            <Gem className="w-4 h-4 text-blue-300" />
            <div className="h-px bg-gradient-to-r from-transparent via-white to-transparent w-12"></div>
            <Crown className="w-4 h-4 text-purple-300" />
          </div>
        </div>

        {/* Premium feature display */}
        <div className="relative bg-black/50 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-2xl">
          <div className="text-center mb-4">
            <Sparkles className="w-8 h-8 mx-auto mb-2 text-yellow-300 animate-pulse" />
            <div className="text-lg font-bold text-white mb-2">{facets[currentFacet]}</div>
            <div className="text-sm text-gray-300">Premium Service</div>
          </div>
          
          {/* Facet selector */}
          <div className="flex justify-center gap-2 mb-4">
            {facets.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentFacet(index)}
                className={`w-3 h-3 transform rotate-45 transition-all duration-300 ${
                  currentFacet === index 
                    ? 'bg-gradient-to-br from-yellow-400 to-orange-500 scale-125' 
                    : 'bg-gray-600 hover:bg-gray-500'
                }`}
              />
            ))}
          </div>

          {/* Luxury features */}
          <div className="space-y-2">
            <div className="flex items-center gap-3 p-2 bg-white/10 rounded-lg border border-white/20">
              <Diamond className="w-4 h-4 text-blue-300" />
              <span className="text-sm font-medium">Exclusive Access</span>
            </div>
            <div className="flex items-center gap-3 p-2 bg-white/10 rounded-lg border border-white/20">
              <Crown className="w-4 h-4 text-purple-300" />
              <span className="text-sm font-medium">Premium Quality</span>
            </div>
            <div className="flex items-center gap-3 p-2 bg-white/10 rounded-lg border border-white/20">
              <Sparkles className="w-4 h-4 text-yellow-300" />
              <span className="text-sm font-medium">VIP Service</span>
            </div>
          </div>
        </div>
      </div>

      {/* Luxury action button */}
      <div className="absolute bottom-6 left-6 right-6">
        <button className="w-full bg-gradient-to-r from-yellow-600 via-yellow-500 to-orange-500 text-black py-3 px-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:from-yellow-500 hover:to-orange-400 transition-all duration-300 shadow-lg shadow-yellow-500/25 border border-yellow-400">
          <Gem className="w-4 h-4" />
          <span>المزيد</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0%, 100% { opacity: 0.1; transform: translateX(-100%); }
          50% { opacity: 0.6; transform: translateX(100%); }
        }
        @keyframes float-1 {
          0%, 100% { transform: rotate(45deg) translateY(0); }
          50% { transform: rotate(45deg) translateY(-5px); }
        }
        @keyframes float-2 {
          0%, 100% { transform: rotate(45deg) translateY(-3px); }
          50% { transform: rotate(45deg) translateY(-8px); }
        }
        @keyframes float-3 {
          0%, 100% { transform: rotate(45deg) translateY(-2px); }
          50% { transform: rotate(45deg) translateY(-7px); }
        }
        .animate-shimmer { animation: shimmer 6s ease-in-out infinite; }
        .animate-float-1 { animation: float-1 3s ease-in-out infinite; }
        .animate-float-2 { animation: float-2 4s ease-in-out infinite; }
        .animate-float-3 { animation: float-3 5s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default ServiceCard18;