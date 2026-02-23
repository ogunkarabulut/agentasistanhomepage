import React from 'react';
import { trustData } from '../data/mock';
import { Shield, Cpu, Globe, Lock } from 'lucide-react';

const TrustSection = () => {
  const trustFeatures = [
    { icon: Shield, label: 'Güvenli Altyapı' },
    { icon: Cpu, label: 'Gelişmiş AI' },
    { icon: Globe, label: '7/24 Erişim' },
    { icon: Lock, label: 'Veri Güvenliği' }
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, rgba(232, 242, 255, 0.5) 0%, rgba(240, 235, 255, 0.4) 50%, rgba(235, 245, 255, 0.5) 100%)'
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Section Header */}
        <div className="mb-12">
          <span className="inline-block text-xs font-mono uppercase tracking-wider text-gray-500 mb-4">
            Güven
          </span>
          <h2 className="heading-1 mb-6">{trustData.title}</h2>
          <p className="body-large text-gray-600 max-w-2xl mx-auto">
            {trustData.description}
          </p>
        </div>

        {/* Trust Features */}
        <div className="flex flex-wrap justify-center gap-6">
          {trustFeatures.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={index}
                className="flex items-center gap-3 bg-white/70 backdrop-blur-sm rounded-full px-6 py-3 border border-white/50 hover:bg-white hover:shadow-md transition-all duration-300"
              >
                <IconComponent className="w-5 h-5 text-purple-500" />
                <span className="text-sm font-medium text-gray-700">
                  {feature.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Decorative Elements */}
        <div className="mt-16 flex justify-center gap-8 opacity-40">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="w-24 h-8 bg-gray-300/50 rounded-lg"
              style={{ opacity: 0.5 + i * 0.1 }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;