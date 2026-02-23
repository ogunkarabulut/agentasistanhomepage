import React, { useState, useRef } from 'react';
import { Play, Pause, ArrowRight, Sparkles, Image, Video, Volume2, VolumeX } from 'lucide-react';

const BeforeAfterSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);
  
  // Ürün görseli
  const beforeImage = "https://customer-assets.emergentagent.com/job_smart-agent-hub-45/artifacts/pgk3bhoy_35419758_1-b2ada5-1650x1650.jpg";
  const afterVideoPlaceholder = false; // Video eklendi
  const afterVideoUrl = "https://customer-assets.emergentagent.com/job_smart-agent-hub-45/artifacts/5x0dhh9a_32ec78d6-9c35-4cfe-9498-2e63d8cf8d1e%20%281%29.mp4";

  const handleVideoClick = () => {
    if (videoRef.current) {
      if (isMuted) {
        videoRef.current.muted = false;
        setIsMuted(false);
      } else {
        videoRef.current.muted = true;
        setIsMuted(true);
      }
    }
  };

  return (
    <section className="py-24 relative overflow-hidden bg-[#F8FAFF]">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-72 h-72 bg-blue-100/50 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-100/40 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-purple-600 mb-4 bg-purple-50 px-4 py-2 rounded-full">
            <Sparkles className="w-4 h-4" />
            Projelerimiz
          </span>
          <h2 className="heading-1 mb-4">Ürün Fotoğrafından UGC Videoya</h2>
          <p className="body-large text-gray-600 max-w-2xl mx-auto">
            <span className="font-semibold text-purple-600">UGC Go</span> ile sadece ürün fotoğrafınızı yükleyin, 
            gerçek insanlarla profesyonel UGC videolar oluşturun.
          </p>
        </div>

        {/* Before/After Container */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          
          {/* BEFORE - Ürün Görseli */}
          <div className="relative group">
            <div className="absolute -top-4 left-4 z-10">
              <span className="bg-gray-800 text-white text-xs font-mono uppercase tracking-wider px-4 py-2 rounded-full">
                Before
              </span>
            </div>
            
            <div className="relative bg-white rounded-3xl p-8 shadow-xl border border-gray-100 overflow-hidden">
              {/* Decorative Grid */}
              <div className="absolute inset-0 opacity-5">
                <div className="w-full h-full" style={{
                  backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)',
                  backgroundSize: '20px 20px'
                }} />
              </div>
              
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
                <img 
                  src={beforeImage}
                  alt="Ürün Görseli"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Overlay Label */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-white/90 backdrop-blur-sm rounded-xl p-3 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                      <Image className="w-5 h-5 text-gray-500" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">Statik Ürün Görseli</p>
                      <p className="text-xs text-gray-500">Tek bir fotoğraf</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Arrow Divider - Desktop */}
          <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/30">
              <ArrowRight className="w-8 h-8 text-white" />
            </div>
          </div>

          {/* Mobile Arrow */}
          <div className="flex lg:hidden justify-center -my-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center shadow-lg rotate-90">
              <ArrowRight className="w-6 h-6 text-white" />
            </div>
          </div>

          {/* AFTER - UGC Video in Phone Mockup */}
          <div className="relative group">
            <div className="absolute -top-4 right-4 z-10">
              <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-mono uppercase tracking-wider px-4 py-2 rounded-full">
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
                    {/* Social Media UI Overlay */}
                    <div className="absolute inset-0 z-10">
                      {/* Top Bar - Instagram/TikTok Style */}
                      <div className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-black/60 to-transparent">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500" />
                            <div>
                              <p className="text-white text-xs font-semibold">ugcgo.co</p>
                              <p className="text-white/60 text-[10px]">Sponsorlu</p>
                            </div>
                          </div>
                          <div className="text-white/80 text-xs">• • •</div>
                        </div>
                      </div>

                      {/* Bottom Engagement Bar */}
                      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                        <div className="flex items-end justify-between">
                          <div className="flex-1 pr-4">
                            <p className="text-white text-xs font-medium mb-1">@ugcgo.co</p>
                            <p className="text-white/80 text-[10px] line-clamp-2">
                              Bu ürünü denedim ve bayıldım! 🔥 #reklam #ugc
                            </p>
                          </div>
                          <div className="flex flex-col items-center gap-4">
                            <div className="flex flex-col items-center">
                              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                                </svg>
                              </div>
                              <span className="text-white text-[10px] mt-1">24.5K</span>
                            </div>
                            <div className="flex flex-col items-center">
                              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                                </svg>
                              </div>
                              <span className="text-white text-[10px] mt-1">1.2K</span>
                            </div>
                            <div className="flex flex-col items-center">
                              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                                </svg>
                              </div>
                              <span className="text-white text-[10px] mt-1">Paylaş</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Video Placeholder / Content Area */}
                    {afterVideoPlaceholder ? (
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 flex items-center justify-center">
                        {/* Placeholder Animation */}
                        <div className="relative">
                          <div className="absolute inset-0 animate-ping">
                            <div className="w-20 h-20 rounded-full bg-white/20" />
                          </div>
                          <button 
                            onClick={() => setIsPlaying(!isPlaying)}
                            className="relative w-20 h-20 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center hover:bg-white/40 transition-colors"
                          >
                            {isPlaying ? (
                              <Pause className="w-8 h-8 text-white ml-0" />
                            ) : (
                              <Play className="w-8 h-8 text-white ml-1" />
                            )}
                          </button>
                        </div>
                        
                        {/* Video Label */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 translate-y-16 text-center">
                          <p className="text-white/90 text-sm font-medium">UGC Video</p>
                          <p className="text-white/60 text-xs">Gerçek içerik üreticisi</p>
                        </div>
                      </div>
                    ) : (
                      // Gerçek video
                      <div className="relative w-full h-full cursor-pointer" onClick={handleVideoClick}>
                        <video 
                          ref={videoRef}
                          className="w-full h-full object-cover"
                          loop
                          muted={isMuted}
                          playsInline
                          autoPlay
                          src={afterVideoUrl}
                        />
                        {/* Sound Indicator - Sol taraf */}
                        <div className="absolute bottom-20 left-3 z-20">
                          <div className={`w-8 h-8 rounded-full ${isMuted ? 'bg-black/50' : 'bg-white/90'} backdrop-blur-sm flex items-center justify-center transition-all duration-300`}>
                            {isMuted ? (
                              <VolumeX className="w-4 h-4 text-white" />
                            ) : (
                              <Volume2 className="w-4 h-4 text-gray-800" />
                            )}
                          </div>
                        </div>
                        {/* Tap to unmute hint */}
                        {isMuted && (
                          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="bg-black/40 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-2 animate-pulse">
                              <Volume2 className="w-4 h-4 text-white" />
                              <span className="text-white text-xs font-medium">Sesi aç</span>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Phone Shadow */}
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-4 bg-black/20 blur-xl rounded-full" />
              </div>

              {/* Floating Badge */}
              <div className="absolute -right-4 top-1/4 bg-white rounded-2xl p-4 shadow-xl border border-gray-100 hidden sm:block">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
                    <Video className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-800">+500%</p>
                    <p className="text-xs text-gray-500">Etkileşim Artışı</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 sm:p-8 border border-purple-100">
            <div className="text-center sm:text-left">
              <h3 className="text-lg font-semibold text-gray-800 mb-1">UGC Go ile Ürünlerinizi Canlandırın</h3>
              <p className="text-sm text-gray-600">Sadece ürün fotoğrafı ile profesyonel UGC videolar oluşturun</p>
            </div>
            <a 
              href="https://ugcgo.co" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-primary whitespace-nowrap group"
            >
              <span>UGC Go'yu Keşfet</span>
              <ArrowRight className="w-4 h-4 ml-2 inline-block group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfterSection;
