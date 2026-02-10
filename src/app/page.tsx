'use client';

import Image from 'next/image';
import {
  Link2,
  Users,
  Heart,
  Lightbulb,
  MessageCircle,
  Handshake,
  Calendar,
  ArrowRight,
  Menu,
  X,
  Sparkles,
} from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showYoungForm, setShowYoungForm] = useState(false);
  const [showMentorForm, setShowMentorForm] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);

  // Yüklenen Resimleri Kullan
  const heroImages = [
    '/hero1.jpeg',
    '/hero2.jpeg',
    '/hero3.jpeg',
  ];

  const sectionImages = [
    '/hero4.jpeg',
    '/hero1.jpeg',
    '/hero2.jpeg',
  ];

  // Mouse tracking
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Scroll event listener
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      const imageIndex = Math.floor(window.scrollY / 1000) % heroImages.length;
      setCurrentImageIndex(imageIndex);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="w-full text-white overflow-hidden bg-black" style={{ position: 'relative', minHeight: '100vh' }}>
      {/* Fixed Background Image */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        overflow: 'hidden',
        backgroundColor: '#000000'
      }}>
        <Image 
          src={heroImages[currentImageIndex]}
          alt="background" 
          fill
          priority
          quality={75}
          sizes="100vw"
          style={{
            objectFit: 'cover',
            objectPosition: 'center',
            zIndex: 1
          }}
        />
        {/* Dark overlay for text readability */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.45)',
          zIndex: 2
        }} />
      </div>
      
      {/* Content wrapper */}
      <div style={{ position: 'relative', zIndex: 10 }}>

      <style>{`
        @keyframes blob {
          0%, 100% { 
            transform: translate(0, 0) scale(1) rotate(0deg);
            opacity: 0.3;
          }
          25% { 
            transform: translate(100px, -80px) scale(1.1) rotate(90deg);
            opacity: 0.35;
          }
          50% { 
            transform: translate(-50px, 100px) scale(0.9) rotate(180deg);
            opacity: 0.25;
          }
          75% { 
            transform: translate(80px, 50px) scale(1.05) rotate(270deg);
            opacity: 0.3;
          }
        }
        
        @keyframes spin {
          0% { transform: rotate(0deg) scale(1); }
          50% { transform: rotate(180deg) scale(1.05); }
          100% { transform: rotate(360deg) scale(1); }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(40px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-25px); }
        }

        @keyframes glow {
          0%, 100% { filter: drop-shadow(0 0 10px rgba(249, 115, 22, 0.3)); }
          50% { filter: drop-shadow(0 0 20px rgba(249, 115, 22, 0.6)); }
        }

        @keyframes shimmer {
          0% { background-position: -1000px 0; }
          100% { background-position: 1000px 0; }
        }

        @keyframes pulse-scale {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        .animate-fadeInUp { animation: fadeInUp 0.8s ease-out; }
        .animate-slideInRight { animation: slideInRight 0.8s ease-out; }
        .animate-float { animation: float 4s ease-in-out infinite; }
        .animate-glow { animation: glow 2s ease-in-out infinite; }
        .animate-pulse-scale { animation: pulse-scale 3s ease-in-out infinite; }
        
        .glass-effect {
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.15);
          box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.1);
        }

        .glass-dark {
          background: rgba(15, 15, 15, 0.8);
          backdrop-filter: blur(15px);
          border: 1px solid rgba(255, 255, 255, 0.15);
          box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.1);
        }

        .gradient-text {
          background: linear-gradient(135deg, #fb923c 0%, #f97316 20%, #ef4444 40%, #10b981 70%, #14b8a6 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-weight: 900;
        }

        .button-glow {
          position: relative;
          overflow: hidden;
          transition: all 0.3s cubic-bezier(0.23, 1, 0.320, 1);
        }

        .button-glow::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
          transition: left 0.6s;
        }

        .button-glow:hover::before {
          left: 100%;
        }

        .button-glow::after {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(circle, rgba(255,255,255,0) 0%, rgba(255,255,255,0.1) 100%);
          opacity: 0;
          transition: opacity 0.3s;
        }

        .button-glow:hover::after {
          opacity: 1;
        }

        .card-hover {
          transition: all 0.5s cubic-bezier(0.23, 1, 0.320, 1);
        }

        .card-hover:hover {
          transform: translateY(-12px);
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.12);
        }

        .gradient-border {
          position: relative;
          background: white;
        }

        .gradient-border::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: inherit;
          padding: 1px;
          background: linear-gradient(135deg, #f97316, #059669);
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          opacity: 0;
          transition: opacity 0.3s;
        }

        .gradient-border:hover::before {
          opacity: 1;
        }

        .reveal {
          position: relative;
          overflow: hidden;
        }

        .reveal::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.3) 50%, transparent 100%);
          animation: slideReveal 3s infinite;
        }

        @keyframes slideReveal {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        /* Form Input Styles */
        input[type="text"],
        input[type="email"],
        textarea,
        select {
          width: 100%;
          padding: 12px 16px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 8px;
          color: white;
          font-size: 14px;
          font-family: inherit;
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
        }

        input[type="text"]::placeholder,
        input[type="email"]::placeholder,
        textarea::placeholder {
          color: rgba(255, 255, 255, 0.5);
        }

        input[type="text"]:focus,
        input[type="email"]:focus,
        textarea:focus,
        select:focus {
          outline: none;
          background: rgba(255, 255, 255, 0.12);
          border-color: rgba(249, 115, 22, 0.6);
          box-shadow: 0 0 20px rgba(249, 115, 22, 0.2);
        }

        textarea {
          resize: vertical;
          min-height: 100px;
        }

        button {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        button:hover {
          transform: translateY(-2px);
        }

        button:active {
          transform: translateY(0);
        }
      `}</style>

      {/* Header */}
      <header className="sticky top-0 z-50 glass-effect shadow-lg border-b border-white/20">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="p-2.5 bg-gradient-to-br from-orange-500 via-orange-600 to-red-500 rounded-xl group-hover:shadow-lg group-hover:scale-110 transition-all duration-300">
              <Link2 className="w-6 h-6 text-white" strokeWidth={2.5} />
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-black gradient-text">Köprü</span>
              <span className="text-xs text-gray-300 font-semibold">Kuşaklar Arası</span>
            </div>
          </div>

          <div className="hidden sm:flex gap-8">
            {['Misyonumuz', 'Özellikler', 'İletişim'].map((item, i) => (
              <a 
                key={i} 
                href={`#${item.toLowerCase().replace(/ı/, 'i').replace(/ş/, 's')}`} 
                className="text-lg font-semibold text-gray-200 hover:text-orange-400 transition-all relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-orange-600 to-emerald-600 group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </div>

          <button className="sm:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-6 h-6 text-orange-400" /> : <Menu className="w-6 h-6 text-orange-400" />}
          </button>
        </nav>

        {mobileMenuOpen && (
          <div className="sm:hidden bg-black/60 backdrop-blur-md border-t border-white/20 px-4 py-4 flex flex-col gap-4 animate-fadeInUp">
            {['Misyonumuz', 'Özellikler', 'İletişim'].map((item, i) => (
              <a key={i} href={`#${item.toLowerCase()}`} className="text-lg font-semibold text-gray-200 hover:text-orange-400">
                {item}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-8 py-20 overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-br from-orange-400/20 to-red-400/10 rounded-full blur-3xl opacity-40 animate-float"></div>
        <div className="absolute -bottom-40 left-20 w-96 h-96 bg-gradient-to-br from-emerald-400/20 to-teal-400/10 rounded-full blur-3xl opacity-30 animate-float" style={{ animationDelay: '1s' }}></div>

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          {/* Left Side - Text */}
          <div className="text-center lg:text-left animate-fadeInUp space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 glass-effect px-4 py-2 rounded-full">
                <Sparkles className="w-4 h-4 text-orange-400" />
                <span className="text-sm font-semibold text-gray-200">Harika bir hareket başlıyor</span>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight">
                <span className="block text-white mb-2">Geçmişin</span>
                <span className="bg-gradient-to-r from-orange-400 via-red-400 to-emerald-400 bg-clip-text text-transparent text-5xl sm:text-6xl lg:text-7xl font-black">Bilgeliği</span>
                <span className="block text-gray-200 mt-2">Geleceğin Enerjisi</span>
              </h1>

              <p className="text-lg sm:text-xl text-gray-300 max-w-2xl leading-relaxed font-light">
                Kuşaklar arasındaki köprüyü güçlendiriyoruz. Yaşlılar ve gençler birbirinden öğreniyor, yaşamı birlikte anlamlandırıyor.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 pt-4">
              <button 
                onClick={() => setShowYoungForm(!showYoungForm)}
                className="group relative px-10 py-4 text-lg font-bold text-white rounded-full overflow-hidden transition-all duration-300 hover:shadow-2xl active:scale-95 button-glow"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-orange-600 via-red-500 to-orange-600 group-hover:from-orange-500 group-hover:via-red-400 group-hover:to-orange-500 transition-all"></div>
                <span className="relative flex items-center justify-center gap-2">
                  Genç Gönüllü Ol
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </span>
              </button>

              <button 
                onClick={() => setShowMentorForm(!showMentorForm)}
                className="group relative px-10 py-4 text-lg font-bold text-white rounded-full overflow-hidden transition-all duration-300 hover:shadow-2xl active:scale-95 button-glow"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-700 via-teal-600 to-emerald-700 group-hover:from-emerald-600 group-hover:via-teal-500 group-hover:to-emerald-600 transition-all"></div>
                <span className="relative">Bilge Rehber Ol</span>
              </button>
            </div>

            <div className="flex gap-8 pt-8 text-center lg:text-left">
              {[
                { num: '10K+', label: 'Gönüllü' },
                { num: '5K+', label: 'Rehber' },
                { num: '1M+', label: 'Hikaye' },
              ].map((stat, i) => (
                <div key={i} className="group">
                  <div className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-orange-400 to-emerald-400 bg-clip-text text-transparent">{stat.num}</div>
                  <div className="text-sm text-gray-400 font-medium group-hover:text-orange-400 transition">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Accent Box (Optional) */}
          <div className="hidden lg:flex justify-center items-center animate-slideInRight">
            <div className="relative w-full max-w-xs h-96 rounded-3xl glass-effect border border-white/20 shadow-2xl flex flex-col items-center justify-center p-8 text-center">
              <Sparkles className="w-16 h-16 text-orange-400 mb-4 animate-pulse-scale" />
              <h3 className="text-2xl font-bold text-white mb-4">Her Yaşın Değeri Var</h3>
              <p className="text-gray-300">Yaş fark etmez. Deneyim fark etmez. Sadece açık bir kalp lazım.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section id="misyonumuz" className="relative py-32 px-4 sm:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/30"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-24 animate-fadeInUp">
            <h2 className="text-5xl sm:text-6xl font-black mb-8">
              <span className="block text-white mb-3">Neden</span>
              <span className="bg-gradient-to-r from-orange-400 to-emerald-400 bg-clip-text text-transparent">Burası Var?</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Kuşaklar arasındaki köprü sadece bir platform değil, bir topluluk hareketi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Heart, title: 'Duygusal Bağ', desc: 'Kuşaklar arasında sadece bilgi değil, sevgi, anlayış ve empati paylaşılır.', color: 'from-orange-500 to-red-500' },
              { icon: Lightbulb, title: 'Bilgelik Aktarımı', desc: 'Yaşlı hayat tecrübesini, gençler de yeni dünya perspektifini öğretirler.', color: 'from-yellow-500 to-orange-500' },
              { icon: Handshake, title: 'Mütevazı Ortaklık', desc: 'Hiç birisi diğerinden üstün değildir. Birbirini tamamlayan insanlar işte bu.', color: 'from-emerald-500 to-teal-500' },
            ].map((item, i) => (
              <div 
                key={i}
                className="glass-effect card-hover rounded-3xl p-10 border border-white/20 group relative overflow-hidden"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 from-white transition-opacity"></div>
                
                <div className="relative z-10">
                  <div className={`mb-6 inline-flex p-4 bg-gradient-to-br ${item.color} rounded-2xl group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                  <p className="text-gray-300 text-lg leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials - Başarı Hikayeleri */}
      <section className="relative py-32 px-4 sm:px-8 bg-gradient-to-b from-black/40 to-black/20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl sm:text-6xl font-black text-center mb-24 animate-fadeInUp">
            <span className="block text-white mb-3">Başarı</span>
            <span className="bg-gradient-to-r from-orange-400 to-emerald-400 bg-clip-text text-transparent">Hikayeleri</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Fatih Abi (74)', role: 'Mentor', text: 'Emeklilikten sonra hayatımın anlamı yok sanıyordum. Bu platform sayesinde Zeynep gibi sevimli bir genci tanıdım. Şimdi bir ay uğramasa eksik kalıyor!', avatar: '👨‍🦳' },
              { name: 'Zeynep (24)', role: 'Genci', text: 'Üniversitede binlerce arkadaşım var ama kimse beni Fatih Abi kadar hakikaten dinlemedi. Birbirinden çok şey öğrendik, birbirimizi gerçekten anladık. Yaş sadece bir sayı işte.', avatar: '👩‍🦱' },
              { name: 'Nur Hanım (68)', role: 'Mentor', text: 'Reklam sektöründe çalıştım ama teknoloji benim başımı ağrıtıyordu. Gözlerimi açan Aydın oldu. Şimdi Instagram\'da paylaşmayı biliyorum!', avatar: '👩‍🦳' },
            ].map((item, i) => (
              <div 
                key={i}
                className="glass-effect rounded-3xl p-8 border border-white/20 group hover:border-orange-400/50 transition-all duration-300"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="text-5xl">{item.avatar}</div>
                  <div>
                    <h4 className="font-bold text-white text-lg">{item.name}</h4>
                    <p className="text-orange-400 text-sm font-semibold">{item.role}</p>
                  </div>
                </div>
                <p className="text-gray-300 leading-relaxed italic">{item.text}</p>
                <div className="mt-6 flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-xl">⭐</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Housing & CSR Section */}
      <section className="relative py-32 px-4 sm:px-8 bg-gradient-to-b from-black/30 to-black/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl sm:text-6xl font-black text-center mb-24 animate-fadeInUp">
            <span className="block text-white mb-3">Barınma &</span>
            <span className="bg-gradient-to-r from-orange-400 to-emerald-400 bg-clip-text text-transparent">Sosyal Sorumluluk</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 rounded-3xl overflow-hidden group cursor-pointer glass-effect border border-white/20 hover:border-orange-400/50 transition-all">
              <Image
                src="/hero5.jpeg"
                alt="Barınma Programı"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end">
                <p className="text-white font-bold p-8 text-xl">Barınma Programı</p>
              </div>
            </div>

            <div>
              <h3 className="text-3xl sm:text-4xl font-bold text-white mb-6">Hizmetimizin Ötesinde</h3>
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                Kuşaklar Arası Köprü, sadece online bir platform değildir. Sosyal sorumluluk ve toplum hizmetinin bir parçası olarak, 
                <span className="text-orange-400 font-semibold"> AFAD, sağlık kuruluşları ve sosyal hizmet birimlerine ücretsiz konaklama sağlıyoruz</span>.
              </p>
              
              <div className="space-y-4">
                <div className="glass-effect rounded-2xl p-6 border border-white/20">
                  <h4 className="font-bold text-white mb-2 flex items-center gap-2">
                    <span className="text-orange-400 text-2xl">🏠</span> Kapasitemiz
                  </h4>
                  <p className="text-gray-300">Şehrimizde yaşlı ve genci için güvenli barınma olanakları sunuyoruz. Felaket, afet veya kriz durumlarında hemşehrilerimiz için yer açıyoruz.</p>
                </div>

                <div className="glass-effect rounded-2xl p-6 border border-white/20">
                  <h4 className="font-bold text-white mb-2 flex items-center gap-2">
                    <span className="text-emerald-400 text-2xl">📚</span> Eğitim & Seminerler
                  </h4>
                  <p className="text-gray-300">Barınma karşılığında, hekim, öğretmen, sosyal çalışmacılar ve uzmanlarınızıyla yaşlılara rehberlik, sağlık, teknoloji gibi konularda seminerler düzenleriz.</p>
                </div>

                <div className="glass-effect rounded-2xl p-6 border border-white/20">
                  <h4 className="font-bold text-white mb-2 flex items-center gap-2">
                    <span className="text-rose-400 text-2xl">❤️</span> Kalp Meselesi
                  </h4>
                  <p className="text-gray-300">Böyle yardımlaşmaların değeri para ile ölçülemez. Bu adımlar, toplum kaynaşmasının ve kuşaklar arası empati döngüsünün göstergesidir.</p>
                </div>
              </div>

              <button className="mt-8 px-8 py-3 bg-gradient-to-r from-orange-600 to-emerald-600 text-white font-bold rounded-full hover:shadow-lg hover:scale-105 transition-all">
                İş Birliği İçin İletişim Kurun
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="relative py-32 px-4 sm:px-8 bg-gradient-to-b from-black/20 to-black/40">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl sm:text-6xl font-black text-center mb-24 animate-fadeInUp">
            <span className="block text-white mb-3">Topluluk</span>
            <span className="bg-gradient-to-r from-orange-400 to-emerald-400 bg-clip-text text-transparent">Etkinlikleri</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { src: '/hero1.jpeg', title: 'Zanaat Atölyesi' },
              { src: '/hero2.jpeg', title: 'Teknoloji Atölyesi' },
              { src: '/hero3.jpeg', title: 'Tarım Atölyesi' },
              { src: '/hero4.jpeg', title: 'Bilgelik Paylaşımı' },
            ].map((photo, i) => (
              <div key={i} className="relative h-64 rounded-2xl overflow-hidden group cursor-pointer glass-effect border border-white/20 hover:border-orange-400/50 transition-all">
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end">
                  <p className="text-white font-bold p-6 text-lg">{photo.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="özellikler" className="relative py-32 px-4 sm:px-8 bg-gradient-to-b from-black/30 to-black/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl sm:text-6xl font-black text-center mb-24 animate-fadeInUp">
            <span className="block text-white mb-3">Platform</span>
            <span className="bg-gradient-to-r from-orange-400 to-emerald-400 bg-clip-text text-transparent">Özellikleri</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {[
              { icon: MessageCircle, title: 'Hikaye Paylaşımı', desc: 'Yaşamdan öğrenilen dersleri, anıları ve ilham veren hikâyeleri paylaşın.', gradient: 'from-orange-600 to-red-500' },
              { icon: Users, title: 'Birebir Mentorluk', desc: 'Güvenilir bir rehber ile bire bir bağlantı kurun ve birbirinden öğrenin.', gradient: 'from-emerald-600 to-teal-500' },
              { icon: Calendar, title: 'Topluluk Etkinlikleri', desc: 'Kahvehane sohbetleri, atölye çalışmaları ve ortak aktivitelere katılın.', gradient: 'from-blue-600 to-cyan-500' },
              { icon: Heart, title: 'Güvenli Ortam', desc: 'Tüm üyelerimizin privacy ve güvenliği bizim için en önemli önceliktir.', gradient: 'from-pink-600 to-rose-500' },
            ].map((item, i) => (
              <div 
                key={i}
                className="glass-effect card-hover rounded-3xl p-8 border border-white/20 group overflow-hidden relative"
              >
                <div className={`absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br ${item.gradient} rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity`}></div>
                
                <div className="relative z-10">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.gradient} p-3 mb-6 group-hover:scale-125 transition-transform`}>
                    <item.icon className="w-full h-full text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-gray-300 text-lg leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="relative py-20 px-4 sm:px-8 bg-gradient-to-r from-orange-900/40 via-red-900/40 to-emerald-900/40">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { number: '2,400+', label: 'Aktif Üye', icon: '👥' },
              { number: '1,850+', label: 'Başarılı Eşleştirme', icon: '🤝' },
              { number: '15,200+', label: 'Paylaşılan Anı', icon: '💭' },
              { number: '98%', label: 'Memnuniyet Oranı', icon: '⭐' },
            ].map((stat, i) => (
              <div key={i} className="text-center group">
                <div className="text-5xl md:text-6xl mb-3 group-hover:scale-125 transition-transform">{stat.icon}</div>
                <div className="text-3xl md:text-4xl font-black bg-gradient-to-r from-orange-400 to-emerald-400 bg-clip-text text-transparent mb-2">{stat.number}</div>
                <p className="text-gray-300 font-semibold text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="iletişim" className="relative py-32 px-4 sm:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-700/80 via-red-700/80 to-emerald-700/80 opacity-80"></div>
        <div className="absolute inset-0 backdrop-blur-sm opacity-50"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-5xl sm:text-6xl font-black text-white mb-8 animate-fadeInUp">Hemen Katıl!</h2>
          <p className="text-xl text-white/95 mb-12 leading-relaxed max-w-2xl mx-auto">
            Yaş fark etmez. Deneyim fark etmez. Sadece açık bir kalp lazım. 
            Bugün adım atın ve bu güzel köprünün parçası olun.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button 
              onClick={() => setShowYoungForm(true)}
              className="group relative px-12 py-4 text-lg font-bold rounded-full overflow-hidden transition-all hover:shadow-2xl active:scale-95 button-glow"
            >
              <div className="absolute inset-0 bg-white group-hover:bg-gray-100 transition-colors"></div>
              <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-500 group-hover:from-orange-700 group-hover:to-red-600 font-bold">Başla</span>
            </button>
            <button 
              onClick={() => setShowMentorForm(true)}
              className="group relative px-12 py-4 text-lg font-bold rounded-full overflow-hidden transition-all hover:shadow-2xl active:scale-95 border-2 border-white button-glow"
            >
              <span className="relative text-white">Daha Fazla Bilgi</span>
            </button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative py-32 px-4 sm:px-8 bg-gradient-to-b from-black/50 to-black/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl sm:text-6xl font-black text-center mb-24 animate-fadeInUp">
            <span className="block text-white mb-3">Sıkça Sorulan</span>
            <span className="bg-gradient-to-r from-orange-400 to-emerald-400 bg-clip-text text-transparent">Sorular</span>
          </h2>

          <div className="space-y-4">
            {[
              { 
                q: 'Kaç yaşında katılabilirim?',
                a: 'Yaşın bir sınırı yok! Düşüncesin açık ve öğrenmeye istekliyse, karşınızda birine kıymet verebiliyorsa sen çoktan hazırsın.'
              },
              { 
                q: 'Bu gerçekten ücretsiz mi?',
                a: 'Evet tamamen ücretsiz! Kuşaklar arası köprü inşa etmek ücretli bir iş değildir. Gönüllü sevgi işidir.'
              },
              { 
                q: 'Eğer biri seçmezsem, bana atanır mı?',
                a: 'Evet! Bir asistan ekibimiz seni senin ilgi ve ihtiyaçlarına göre en uygun kişiyle eşleştirir. Ancak siz de sevgiyle seçme hakkınız vardır.'
              },
              { 
                q: 'Çevrimiçi mi, yüz yüze mi?',
                a: 'Her ikisi de mümkündür! Video çağrılar veya güvenli mekanlarda buluşabilirsin. Senin rahat ettiğin şekilde devam edersiniz.'
              },
            ].map((faq, i) => (
              <button
                key={i}
                onClick={() => setExpandedFAQ(expandedFAQ === i ? null : i)}
                className="w-full glass-effect rounded-2xl p-6 border border-white/20 hover:border-orange-400/50 transition-all text-left group"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-bold text-white text-lg flex-1 group-hover:text-orange-300 transition">{faq.q}</h3>
                  <span className="text-orange-400 text-2xl font-bold transition-transform duration-300" style={{
                    transform: expandedFAQ === i ? 'rotate(45deg)' : 'rotate(0deg)'
                  }}>+</span>
                </div>
                {expandedFAQ === i && (
                  <p className="text-gray-300 mt-4 leading-relaxed">{faq.a}</p>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/90 text-gray-300 py-20 px-4 sm:px-8 relative overflow-hidden border-t border-white/10">
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-gradient-to-br from-orange-500 to-emerald-600 rounded-lg">
                  <Link2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-xl font-bold text-white">Köprü</div>
                  <div className="text-xs text-gray-500">Kuşaklar Arası</div>
                </div>
              </div>
              <p className="text-gray-400">Duygusal bağlılık, bilgelik aktarımı ve mütevazı ortaklık.</p>
            </div>
            {['Hızlı Linkler', 'Yasal', 'İletişim'].map((col, i) => (
              <div key={i}>
                <h4 className="text-white font-bold mb-4">{col}</h4>
                <ul className="space-y-3 text-gray-400">
                  {i === 0 && (
                    <>
                      <li><a href="#misyonumuz" className="hover:text-orange-400 hover:translate-x-1 transition-all inline-block">→ Misyonumuz</a></li>
                      <li><a href="#özellikler" className="hover:text-orange-400 hover:translate-x-1 transition-all inline-block">→ Özellikler</a></li>
                      <li><a href="#iletişim" className="hover:text-orange-400 hover:translate-x-1 transition-all inline-block">→ Başla</a></li>
                    </>
                  )}
                  {i === 1 && (
                    <>
                      <li><a href="#" className="hover:text-orange-400 transition">Gizlilik Politikası</a></li>
                      <li><a href="#" className="hover:text-orange-400 transition">Kullanım Şartları</a></li>
                    </>
                  )}
                  {i === 2 && (
                    <>
                      <li>📧 info@kopruu.com</li>
                      <li>📱 +90 (541) 123 4567</li>
                    </>
                  )}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-gray-500">
            <p>&copy; 2026 Kuşaklar Arası Köprü. Tüm hakkları saklıdır. ❤️</p>
          </div>
        </div>
      </footer>

      {/* Young Volunteer Form Modal */}
      {showYoungForm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-lg flex items-center justify-center z-50 p-4 animate-fadeInUp">
          <div className="glass-effect rounded-3xl p-8 max-w-md w-full shadow-2xl border border-white/20">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-gradient-to-br from-orange-500 to-red-500 rounded-full">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-white">Genç Gönüllü Ol</h3>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">Yaşlılardan hayat tecrübesi öğren, anılarını dinle ve yeni dostluklar kur.</p>
            <div className="space-y-4 mb-6">
              <input type="text" placeholder="Adınız" className="w-full glass-effect border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-400 focus:bg-white/10 transition text-white placeholder-gray-400" />
              <input type="email" placeholder="Email" className="w-full glass-effect border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-400 focus:bg-white/10 transition text-white placeholder-gray-400" />
              <input type="tel" placeholder="Telefon" className="w-full glass-effect border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-400 focus:bg-white/10 transition text-white placeholder-gray-400" />
            </div>
            <div className="flex gap-4">
              <button 
                onClick={() => setShowYoungForm(false)}
                className="flex-1 glass-effect border border-white/20 hover:border-white/40 text-white font-bold py-3 rounded-xl transition">
                Kapat
              </button>
              <button className="flex-1 bg-gradient-to-r from-orange-600 to-red-500 hover:shadow-lg text-white font-bold py-3 rounded-xl transition">
                Gönder
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mentor Form Modal */}
      {showMentorForm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-lg flex items-center justify-center z-50 p-4 animate-fadeInUp">
          <div className="glass-effect rounded-3xl p-8 max-w-md w-full shadow-2xl border border-white/20">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-white">Bilge Rehber Ol</h3>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">Gençlerle deneyimlerini paylaş, onları yönlendir ve yaşam hikâyeni anlat.</p>
            <div className="space-y-4 mb-6">
              <input type="text" placeholder="Adınız" className="w-full glass-effect border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-400 focus:bg-white/10 transition text-white placeholder-gray-400" />
              <input type="email" placeholder="Email" className="w-full glass-effect border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-400 focus:bg-white/10 transition text-white placeholder-gray-400" />
              <input type="tel" placeholder="Telefon" className="w-full glass-effect border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-400 focus:bg-white/10 transition text-white placeholder-gray-400" />
            </div>
            <div className="flex gap-4">
              <button 
                onClick={() => setShowMentorForm(false)}
                className="flex-1 glass-effect border border-white/20 hover:border-white/40 text-white font-bold py-3 rounded-xl transition">
                Kapat
              </button>
              <button className="flex-1 bg-gradient-to-r from-emerald-700 to-teal-600 hover:shadow-lg text-white font-bold py-3 rounded-xl transition">
                Gönder
              </button>
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
