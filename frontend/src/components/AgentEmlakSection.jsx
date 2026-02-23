import React, { useState } from 'react';
import { Play, Pause, ArrowRight, Home, Video, Users, Clock, TrendingUp, Eye, Building2, Image } from 'lucide-react';

const AgentEmlakSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  
  // Placeholder - sonradan değiştirilecek
  const beforeImage = "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=400&fit=crop"; // Boş ev görseli placeholder
  const afterVideoPlaceholder = true; // Video yüklendiğinde false yapılacak

  const benefits = [
    {
      icon: Video,
      title: "Profesyonel Video Tanıtım",
      description: "Gerçek karakterler ile etkileyici ev tanıtım videoları"
    },
    {
      icon: Clock,
      title: "Hızlı Üretim",
      description: "Dakikalar içinde profesyonel kalitede içerik"
    },
    {
      icon: TrendingUp,
      title: "Satış Hızı Artışı",
      description: "Videolu ilanlar %73 daha hızlı satılıyor"
    },
    {
      icon: Eye,
      title: "Daha Fazla Görüntülenme",
      description: "Video içerikler 5x daha fazla etkileşim alıyor"
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, rgba(248, 250, 255, 1) 0%, rgba(235, 245, 255, 0.6) 50%, rgba(248, 250, 255, 1) 100%)'
        }}
      />
      
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-40 left-10 w-80 h-80 bg-cyan-100/40 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-600 mb-4 bg-cyan-50 px-4 py-2 rounded-full">
            <Building2 className="w-4 h-4" />
            Emlakçılara Özel
          </span>
          <h2 className="heading-1 mb-4">Boş Evleri Konuşturun</h2>
          <p className="body-large text-gray-600 max-w-2xl mx-auto">
            <span className="font-semibold text-cyan-600">Agent Emlak</span> ile sadece ev fotoğrafınızı yükleyin, 
            gerçek karakterler evinizi videolu olarak tanıtsın.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="bg-white/70 backdrop-blur-sm rounded-xl p-5 border border-white/50 hover:shadow-lg hover:bg-white transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <benefit.icon className="w-5 h-5 text-white" />
              </div>
              <h4 className="text-sm font-semibold text-gray-800 mb-1">{benefit.title}</h4>
              <p className="text-xs text-gray-500">{benefit.description}</p>
            </div>
          ))}
        </div>

        {/* Before/After Container */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          
          {/* BEFORE - Boş Ev Görseli */}
          <div className="relative group">
            <div className="absolute -top-4 left-4 z-10">
              <span className="bg-gray-800 text-white text-xs font-mono uppercase tracking-wider px-4 py-2 rounded-full">
                Before
              </span>
            </div>
            
            <div className="relative bg-white rounded-3xl p-6 shadow-xl border border-gray-100 overflow-hidden">
              {/* Browser Mockup */}
              <div className="bg-gray-100 rounded-t-xl p-3 flex items-center gap-2 mb-0">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="flex-1 bg-white rounded-md px-3 py-1 text-xs text-gray-400 ml-2">
                  sahibinden.com/ilan/...
                </div>
              </div>
              
              <div className="relative aspect-video rounded-b-xl overflow-hidden bg-gray-50">
                <img 
                  src={beforeImage}
                  alt="Boş Ev Görseli"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Static Image Indicator */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                  <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4 text-center">
                    <Image className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm font-medium text-gray-700">Statik Fotoğraf</p>
                    <p className="text-xs text-gray-500">Düşük etkileşim</p>
                  </div>
                </div>
              </div>
              
              {/* Stats */}
              <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                <div className="bg-red-50 rounded-lg p-2">
                  <p className="text-lg font-bold text-red-500">127</p>
                  <p className="text-[10px] text-gray-500">Görüntülenme</p>
                </div>
                <div className="bg-red-50 rounded-lg p-2">
                  <p className="text-lg font-bold text-red-500">3</p>
                  <p className="text-[10px] text-gray-500">İletişim</p>
                </div>
                <div className="bg-red-50 rounded-lg p-2">
                  <p className="text-lg font-bold text-red-500">45 gün</p>
                  <p className="text-[10px] text-gray-500">Satış Süresi</p>
                </div>
              </div>
            </div>
          </div>

          {/* Arrow Divider - Desktop */}
          <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 translate-y-24 z-20">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center shadow-lg shadow-cyan-500/30">
              <ArrowRight className="w-8 h-8 text-white" />
            </div>
          </div>

          {/* Mobile Arrow */}
          <div className="flex lg:hidden justify-center -my-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center shadow-lg rotate-90">
              <ArrowRight className="w-6 h-6 text-white" />
            </div>
          </div>

          {/* AFTER - Video Tanıtım in Phone Mockup */}
          <div className="relative group">
            <div className="absolute -top-4 right-4 z-10">
              <span className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-xs font-mono uppercase tracking-wider px-4 py-2 rounded-full">
                After
              </span>
            </div>

            <div className="relative flex justify-center">
              {/* Phone Mockup */}
              <div className="relative w-[280px] sm:w-[320px]">
                {/* Phone Frame */}
                <div className="relative bg-gray-900 rounded-[3rem] p-3 shadow-2xl">
                  {/* Phone Notch */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-gray-900 rounded-b-3xl z-20" />
                  
                  {/* Screen */}
                  <div className="relative bg-black rounded-[2.5rem] overflow-hidden aspect-[9/19.5]">
                    {/* Real Estate App UI */}
                    <div className="absolute inset-0 z-10">
                      {/* Top Bar */}
                      <div className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-black/70 to-transparent">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
                              <Home className="w-4 h-4 text-white" />
                            </div>
                            <div>
                              <p className="text-white text-xs font-semibold">Agent Emlak</p>
                              <p className="text-white/60 text-[10px]">Ev Tanıtımı</p>
                            </div>
                          </div>
                          <div className="bg-red-500 px-2 py-0.5 rounded text-[10px] text-white font-medium animate-pulse">
                            CANLI
                          </div>
                        </div>
                      </div>

                      {/* Property Info Overlay */}
                      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 via-black/60 to-transparent">
                        {/* Character Avatar */}
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center ring-2 ring-white/30">
                            <Users className="w-5 h-5 text-white" />
                          </div>
                          <div className="flex-1">
                            <p className="text-white text-xs font-medium">Ayşe - Emlak Danışmanı</p>
                            <p className="text-white/70 text-[10px]">"Bu muhteşem daireyi size tanıtmak istiyorum..."</p>
                          </div>
                        </div>
                        
                        {/* Property Details */}
                        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 mb-3">
                          <p className="text-white text-sm font-semibold mb-1">3+1 Lüks Daire - Kadıköy</p>
                          <div className="flex items-center gap-3 text-white/80 text-[10px]">
                            <span>📐 145 m²</span>
                            <span>🛏️ 3 Oda</span>
                            <span>🚿 2 Banyo</span>
                          </div>
                        </div>
                        
                        {/* CTA Button */}
                        <button className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-xs font-semibold py-2.5 rounded-xl">
                          Hemen İletişime Geç
                        </button>
                      </div>
                    </div>

                    {/* Video Placeholder / Content Area */}
                    {afterVideoPlaceholder ? (
                      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 via-blue-500 to-indigo-600 flex items-center justify-center">
                        {/* Animated Background Pattern */}
                        <div className="absolute inset-0 opacity-20">
                          <div className="absolute top-1/4 left-1/4 w-32 h-32 border border-white/30 rounded-full animate-ping" style={{ animationDuration: '3s' }} />
                          <div className="absolute bottom-1/3 right-1/4 w-24 h-24 border border-white/20 rounded-full animate-ping" style={{ animationDuration: '4s' }} />
                        </div>
                        
                        {/* Play Button */}
                        <div className="relative">
                          <div className="absolute inset-0 animate-ping">
                            <div className="w-20 h-20 rounded-full bg-white/20" />
                          </div>
                          <button 
                            onClick={() => setIsPlaying(!isPlaying)}
                            className="relative w-20 h-20 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center hover:bg-white/40 transition-colors"
                          >
                            {isPlaying ? (
                              <Pause className="w-8 h-8 text-white" />
                            ) : (
                              <Play className="w-8 h-8 text-white ml-1" />
                            )}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <video 
                        className="w-full h-full object-cover"
                        loop
                        muted
                        playsInline
                      />
                    )}
                  </div>
                </div>

                {/* Phone Shadow */}
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-4 bg-black/20 blur-xl rounded-full" />
              </div>

              {/* Stats Badge */}
              <div className="absolute -left-4 top-1/4 bg-white rounded-2xl p-4 shadow-xl border border-gray-100 hidden sm:block">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-800">+73%</p>
                    <p className="text-xs text-gray-500">Daha Hızlı Satış</p>
                  </div>
                </div>
              </div>

              {/* Views Badge */}
              <div className="absolute -right-4 bottom-1/3 bg-white rounded-2xl p-3 shadow-xl border border-gray-100 hidden sm:block">
                <div className="flex items-center gap-2">
                  <Eye className="w-5 h-5 text-cyan-500" />
                  <div>
                    <p className="text-lg font-bold text-gray-800">5x</p>
                    <p className="text-[10px] text-gray-500">Görüntülenme</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-2xl p-6 sm:p-8 border border-cyan-100">
            <div className="text-center sm:text-left">
              <h3 className="text-lg font-semibold text-gray-800 mb-1">Emlak İlanlarınızı Dönüştürün</h3>
              <p className="text-sm text-gray-600">Boş ev fotoğraflarını profesyonel video tanıtımlara çevirin</p>
            </div>
            <a 
              href="https://agentemlak.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-primary whitespace-nowrap group bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700"
            >
              <span>Agent Emlak'ı Keşfet</span>
              <ArrowRight className="w-4 h-4 ml-2 inline-block group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AgentEmlakSection;
