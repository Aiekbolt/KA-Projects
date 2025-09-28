import { ArrowRight, Shield, Clock, Award, Sparkles, Star } from 'lucide-react';

export default function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('iletisim');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="anasayfa" className="relative gradient-animated text-white overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-blue-300/5 rounded-full blur-3xl animate-float" style={{animationDelay: '4s'}}></div>
      </div>
      
      {/* Floating Icons */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <Sparkles className="absolute top-20 right-20 text-yellow-300/30 animate-pulse" size={24} />
        <Star className="absolute top-40 left-20 text-yellow-300/20 animate-ping" size={16} />
        <Sparkles className="absolute bottom-40 right-40 text-white/20 animate-pulse" size={20} style={{animationDelay: '1s'}} />
        <Star className="absolute bottom-20 left-40 text-yellow-300/30 animate-ping" size={18} style={{animationDelay: '2s'}} />
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left animate-slide-in-left">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 glass-effect">
              <Shield className="text-yellow-400" size={20} />
              <span className="text-sm font-medium">15 Yıllık Güvenilir Hizmet</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 animate-fade-in-up">
              Ev Aletleriniz
              <span className="block bg-gradient-to-r from-yellow-400 to-yellow-300 bg-clip-text text-transparent animate-pulse">Türkiye'nin Güvenli Ellerde</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed animate-fade-in-up" style={{animationDelay: '0.2s'}}>
              Türkiye genelinde 15 yıllık deneyimimizle tüm markaların küçük ev aletlerini profesyonelce tamir ediyoruz
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
              <button
                onClick={scrollToContact}
                className="bg-gradient-to-r from-yellow-500 to-yellow-400 text-blue-900 px-8 py-4 rounded-xl font-bold text-lg hover:from-yellow-400 hover:to-yellow-300 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl flex items-center justify-center gap-2 animate-pulse-glow"
              >
                Ücretsiz Keşif İsteyin
                <ArrowRight size={20} className="animate-bounce" />
              </button>
              
              <a
                href="tel:+905455823441"
                className="border-2 border-white/50 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-blue-600 transition-all duration-300 transform hover:scale-105 text-center glass-effect hover:glass-effect-hover backdrop-blur-sm"
              >
                Hemen Ara: 0545 582 34 41
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-6 text-sm animate-fade-in-up" style={{animationDelay: '0.6s'}}>
              <div className="flex items-center gap-2 bg-white/10 px-3 py-2 rounded-full glass-effect hover-lift">
                <Shield className="text-yellow-400 animate-pulse" size={20} />
                <span>6 Ay Garanti</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 px-3 py-2 rounded-full glass-effect hover-lift">
                <Clock className="text-yellow-400 animate-pulse" size={20} />
                <span>Hızlı Teslimat</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 px-3 py-2 rounded-full glass-effect hover-lift">
                <Award className="text-yellow-400 animate-pulse" size={20} />
                <span>15 Yıl Deneyim</span>
              </div>
            </div>
          </div>

          <div className="relative animate-slide-in-right">
            <img
              src="/photos/gorsel1.jpg"
              alt="Profesyonel teknisyen ev aletlerini tamir ediyor"
              className="rounded-2xl shadow-2xl w-full h-[400px] md:h-[500px] object-cover hover-lift border-4 border-white/20"
            />
            
            {/* Glowing Border Effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-400/20 to-yellow-400/20 blur-xl -z-10"></div>
            
            {/* Floating Stats Card */}
            <div className="absolute -bottom-6 -left-6 bg-white text-gray-800 p-6 rounded-xl shadow-2xl hover-lift glass-effect animate-scale-in">
              <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">500+</div>
              <div className="text-sm font-medium">Mutlu Müşteri</div>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center animate-pulse">
                <span className="text-white text-xs">✓</span>
              </div>
            </div>
            
            {/* Additional Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-yellow-400 text-blue-900 p-3 rounded-full shadow-lg animate-float">
              <Award size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Wave Separator */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" className="w-full h-12 fill-gray-50 drop-shadow-lg">
          <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"></path>
        </svg>
      </div>
    </section>
  );
}