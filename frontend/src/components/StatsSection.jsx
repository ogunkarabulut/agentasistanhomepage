import React from 'react';
import { statsData } from '../data/mock';
import { TrendingUp, TrendingDown, Users, Clock, PhoneCall, DollarSign } from 'lucide-react';

const StatsSection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, rgba(248, 250, 255, 1) 0%, rgba(235, 242, 255, 0.5) 50%, rgba(248, 250, 255, 1) 100%)'
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-mono uppercase tracking-wider text-gray-500 mb-4">
            Verilerle Kanıtlanmış
          </span>
          <h2 className="heading-1 mb-4">{statsData.title}</h2>
          <p className="body-medium text-gray-600 max-w-2xl mx-auto">
            {statsData.subtitle}
          </p>
        </div>

        {/* Comparison Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Without AI Card */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-gray-200 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-100/50 rounded-full blur-3xl -mr-16 -mt-16" />
            
            <div className="relative">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                  <TrendingDown className="w-6 h-6 text-red-500" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">{statsData.withoutAI.title}</h3>
                  <p className="text-sm text-gray-500">Geleneksel Yöntemler</p>
                </div>
              </div>

              <div className="space-y-4">
                {statsData.withoutAI.stats.map((stat, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-red-50/50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <stat.icon className="w-5 h-5 text-red-400" />
                      <span className="text-sm text-gray-700">{stat.label}</span>
                    </div>
                    <span className="text-lg font-bold text-red-600">{stat.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* With AI Card */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-200 relative overflow-hidden shadow-lg">
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-200/50 rounded-full blur-3xl -mr-16 -mt-16" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-emerald-200/30 rounded-full blur-2xl -ml-12 -mb-12" />
            
            {/* Recommended Badge */}
            <div className="absolute top-4 right-4">
              <span className="bg-green-500 text-white text-xs font-mono uppercase tracking-wider px-3 py-1 rounded-full">
                Önerilen
              </span>
            </div>
            
            <div className="relative">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-green-200 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">{statsData.withAI.title}</h3>
                  <p className="text-sm text-gray-500">AI Destekli Çözümler</p>
                </div>
              </div>

              <div className="space-y-4">
                {statsData.withAI.stats.map((stat, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-white/60 rounded-xl border border-green-100">
                    <div className="flex items-center gap-3">
                      <stat.icon className="w-5 h-5 text-green-500" />
                      <span className="text-sm text-gray-700">{stat.label}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-green-600">{stat.value}</span>
                      {stat.improvement && (
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                          {stat.improvement}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {statsData.highlights.map((highlight, index) => (
            <div
              key={index}
              className="bg-white/70 backdrop-blur-sm rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 border border-gray-100"
            >
              <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent mb-2">
                {highlight.value}
              </div>
              <p className="text-sm text-gray-600">{highlight.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
