import React from 'react';
import { heroData } from '../data/mock';
import { Phone, Mic, Waves } from 'lucide-react';

const HeroSection = () => {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, rgba(232, 240, 255, 0.9) 0%, rgba(240, 235, 255, 0.7) 25%, rgba(248, 250, 255, 0.6) 50%, rgba(255, 255, 255, 0.9) 75%, rgba(248, 250, 255, 1) 100%)'
      }}
    >
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-blue-200/40 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-purple-200/40 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-100/30 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 text-center">
        {/* Announcement Badge */}
        <div
          className="inline-flex items-center gap-2 bg-white/40 backdrop-blur-sm rounded-full px-4 py-2 mb-8 animate-fade-in-up"
          style={{ animationDelay: '0.1s' }}
        >
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="text-xs font-mono uppercase tracking-wider text-gray-700">
            AI Destekli Çözümler
          </span>
        </div>

        {/* Main Headline */}
        <h1
          className="heading-hero mb-6 animate-fade-in-up"
          style={{ animationDelay: '0.2s' }}
        >
          {heroData.headline}
        </h1>

        {/* Subheadline */}
        <p
          className="body-large text-gray-600 max-w-2xl mx-auto mb-10 animate-fade-in-up"
          style={{ animationDelay: '0.3s' }}
        >
          {heroData.subheadline}
        </p>

        {/* CTA Buttons - Kaldırıldı */}
        <div
          className="mb-16 animate-fade-in-up"
          style={{ animationDelay: '0.4s' }}
        >
        </div>

        {/* Voice Interface Visual */}
        <div
          className="relative max-w-lg mx-auto animate-fade-in-up"
          style={{ animationDelay: '0.5s' }}
        >
          <div className="bg-white/60 backdrop-blur-lg rounded-2xl p-6 shadow-xl border border-white/40">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                <Mic className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">AI Asistan Aktif</p>
                <p className="text-xs text-gray-500">Müşteri çağrısı alınıyor...</p>
              </div>
              <div className="flex items-center gap-1">
                <Phone className="w-4 h-4 text-green-500" />
                <span className="text-xs font-mono text-green-500">CANLI</span>
              </div>
            </div>
            
            {/* Waveform Visualization */}
            <div className="flex items-center justify-center gap-1 h-12">
              {[...Array(20)].map((_, i) => (
                <div
                  key={i}
                  className="w-1 bg-gradient-to-t from-blue-400 to-purple-500 rounded-full"
                  style={{
                    height: `${Math.random() * 100}%`,
                    animation: `pulse 1s ease-in-out ${i * 0.05}s infinite`,
                    minHeight: '4px'
                  }}
                />
              ))}
            </div>
            
            <div className="mt-4 flex items-center justify-between text-xs text-gray-500 font-mono">
              <span>00:42</span>
              <div className="flex items-center gap-1">
                <Waves className="w-3 h-3" />
                <span>HD Ses Kalitesi</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-gray-400 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;