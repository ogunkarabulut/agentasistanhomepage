import { PhoneCall, Clock, Users, DollarSign, PhoneMissed, UserX } from 'lucide-react';

export const heroData = {
  headline: "İşletmeniz İçin Akıllı AI Asistanlar",
  subheadline: "Sesli AI Agent'lar, otomasyonlar ve özel yapay zeka projeleriyle müşteri iletişiminizi 7/24 yöneten akıllı çözümler geliştiriyoruz.",
  ctaPrimary: "Demo Talep Et",
  ctaSecondary: "Nasıl Çalışıyor?"
};

export const servicesData = [
  {
    id: 1,
    title: "Uygulama Geliştirme",
    description: "Özel ihtiyaçlarınıza uygun, yapay zeka destekli web ve mobil uygulamalar geliştiriyoruz. Otomasyon, veri işleme ve entegrasyon süreçlerini uçtan uca yönetiyoruz.",
    icon: "code",
    accent: "accent-blue"
  },
  {
    id: 2,
    title: "Sesli AI Agent",
    description: "Müşterilerinizi arayan, gelen çağrıları karşılayan, randevu alan ve bilgi toplayan insan gibi konuşan sesli yapay zeka asistanları geliştiriyoruz.",
    icon: "phone",
    accent: "accent-purple"
  },
  {
    id: 3,
    title: "AI Proje & Otomasyon",
    description: "CRM, WhatsApp, çağrı sistemleri ve iş süreçlerinizi yapay zeka ile otomatikleştiriyoruz.",
    icon: "settings",
    accent: "accent-orange"
  }
];

export const benefitsData = {
  title: "Sesli AI Agent Ne Kazandırır?",
  tagline: "Tek bir müşteri bile kaçırmayın.",
  benefits: [
    {
      id: 1,
      text: "Aynı anda yüzlerce aramayı karşılayabilir",
      icon: "phone-call"
    },
    {
      id: 2,
      text: "7/24 kesintisiz çalışır, mesai kavramı yoktur",
      icon: "clock"
    },
    {
      id: 3,
      text: "İnsan gibi konuşur, robotik değildir",
      icon: "users"
    },
    {
      id: 4,
      text: "Görüşmeleri analiz eder ve raporlar",
      icon: "bar-chart"
    },
    {
      id: 5,
      text: "Kaçan çağrı problemini tamamen ortadan kaldırır",
      icon: "refresh-cw"
    },
    {
      id: 6,
      text: "Birden fazla gelen çağrıyı aynı anda yönetir",
      icon: "zap"
    }
  ]
};

export const statsData = {
  title: "AI Asistan Kullanan vs Kullanmayan İşletmeler",
  subtitle: "Rakamlar her şeyi anlatıyor. AI destekli müşteri hizmetleri ile farkı görün.",
  withoutAI: {
    title: "AI Kullanmayan İşletmeler",
    stats: [
      { icon: PhoneMissed, label: "Kaçırılan Çağrı Oranı", value: "%35" },
      { icon: Clock, label: "Ortalama Bekleme Süresi", value: "8+ dk" },
      { icon: UserX, label: "Müşteri Kaybı Oranı", value: "%28" },
      { icon: DollarSign, label: "Çağrı Başına Maliyet", value: "₺45" }
    ]
  },
  withAI: {
    title: "AI Kullanan İşletmeler",
    stats: [
      { icon: PhoneCall, label: "Kaçırılan Çağrı Oranı", value: "%0", improvement: "-%100" },
      { icon: Clock, label: "Ortalama Bekleme Süresi", value: "0 sn", improvement: "Anında" },
      { icon: Users, label: "Müşteri Memnuniyeti", value: "%94", improvement: "+%42" },
      { icon: DollarSign, label: "Çağrı Başına Maliyet", value: "₺8", improvement: "-%82" }
    ]
  },
  highlights: [
    { value: "7/24", label: "Kesintisiz Hizmet" },
    { value: "%300", label: "Verimlilik Artışı" },
    { value: "500+", label: "Anlık Çağrı Kapasitesi" },
    { value: "<%1", label: "Hata Oranı" }
  ]
};

export const stepsData = {
  title: "Nasıl Çalışıyor?",
  steps: [
    {
      id: 1,
      number: "01",
      title: "İhtiyacınızı Anlıyoruz",
      description: "İş süreçlerinizi ve hedeflerinizi detaylı analiz ediyoruz."
    },
    {
      id: 2,
      number: "02",
      title: "Size Özel AI Agent Tasarlıyoruz",
      description: "İşletmenize özel senaryo ve konuşma akışları oluşturuyoruz."
    },
    {
      id: 3,
      number: "03",
      title: "Sistemlerinize Entegre Ediyoruz",
      description: "CRM, telefon ve diğer sistemlerinizle sorunsuz entegrasyon sağlıyoruz."
    },
    {
      id: 4,
      number: "04",
      title: "Canlıya Alıp Performansı Ölçüyoruz",
      description: "Sürekli izleme ve optimizasyon ile en iyi sonuçları elde ediyoruz."
    }
  ]
};

export const trustData = {
  title: "Gerçek iş problemleri için gerçek AI çözümleri",
  description: "Modern işletmeler için tasarlanmış, ölçeklenebilir ve güvenilir yapay zeka çözümleri sunuyoruz."
};

export const ctaData = {
  title: "AI ile İşinizi Bir Üst Seviyeye Taşıyın",
  description: "Agent Asistan ile müşteri iletişiminizi otomatikleştirin, zaman kazanın ve satışlarınızı artırın.",
  button: "Bizimle İletişime Geç"
};

export const footerData = {
  brand: "Agent Asistan",
  tagline: "AI Solutions Company",
  links: [
    { label: "İletişim", href: "#contact" },
    { label: "Demo", href: "#demo" },
    { label: "Gizlilik Politikası", href: "#privacy" }
  ],
  copyright: `© ${new Date().getFullYear()} Agent Asistan. Tüm hakları saklıdır.`
};

export const navigationData = {
  logo: "Agent Asistan",
  links: [
    { label: "Hizmetler", href: "#services" },
    { label: "Nasıl Çalışır", href: "#how-it-works" },
    { label: "İletişim", href: "#contact" }
  ],
  ctaButton: "Bilgi Al"
};