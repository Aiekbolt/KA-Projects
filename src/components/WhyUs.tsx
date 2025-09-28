import { CheckCircle, Wrench, DollarSign, Truck, Shield, Clock, Zap, Star } from 'lucide-react';

const advantages = [
  {
    icon: CheckCircle,
    title: 'Ücretsiz Keşif ve Analiz',
    description: 'Cihazınızı ücretsiz olarak inceleyip detaylı rapor sunuyoruz',
    color: 'from-green-500 to-green-600'
  },
  {
    icon: DollarSign,
    title: 'Şeffaf Fiyatlandırma',
    description: 'Önceden belirtilen fiyat, sonradan ek ücret talep edilmez',
    color: 'from-yellow-500 to-yellow-600'
  },
  {
    icon: Clock,
    title: 'Hızlı Teslimat',
    description: 'Ortalama 2-3 iş günü içinde tamiri tamamlıyoruz',
    color: 'from-blue-500 to-blue-600'
  },
  {
    icon: Shield,
    title: '6 Ay Garanti',
    description: 'Yapılan tüm tamirler için 6 ay garanti veriyoruz',
    color: 'from-purple-500 to-purple-600'
  },
  {
    icon: Truck,
    title: 'Kapınızdan Alım-Teslim',
    description: 'Cihazınızı kapınızdan alır, tamirden sonra teslim ederiz',
    color: 'from-red-500 to-red-600'
  },
  {
    icon: Wrench,
    title: 'Orijinal Yedek Parça',
    description: 'Sadece orijinal ve kaliteli yedek parça kullanıyoruz',
    color: 'from-indigo-500 to-indigo-600'
  }
];

export default function WhyUs() {
  return (
    <section id="neden-biz" className="py-20 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-blue-100/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-40 left-10 w-96 h-96 bg-yellow-100/20 rounded-full blur-3xl animate-float" style={{animationDelay: '3s'}}></div>
        <Star className="absolute top-40 right-40 text-yellow-300/30 animate-pulse" size={24} />
        <Zap className="absolute bottom-60 left-20 text-blue-300/30 animate-ping" size={20} />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-600 px-4 py-2 rounded-full mb-6">
            <Star size={16} />
            <span className="text-sm font-medium">Avantajlarımız</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 to-blue-800 bg-clip-text text-transparent mb-6">
            Neden Türkiye'nin En Güvenilir Tamir Merkezi?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Türkiye genelinde 15 yıllık deneyimimiz ve tüm markaların 
            cihazlarını tamir etme uzmanlığımızla güvenilir çözüm ortağınızız
          </p>
        </div>

        {/* Turkey Coverage Map */}
        <div className="mb-16 animate-fade-in-up">
          <div className="bg-gradient-to-r from-blue-50 to-green-50 p-8 rounded-2xl border border-blue-100">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">🇹🇷 Türkiye Geneli Hizmet</h3>
              <p className="text-gray-600">İstanbul merkezli olmakla birlikte Türkiye'nin her yerinden cihaz kabul ediyoruz</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 hover-lift">
                <div className="text-2xl mb-2">🏙️</div>
                <h4 className="font-bold text-gray-800">İstanbul & Marmara</h4>
                <p className="text-sm text-gray-600">Aynı gün servis</p>
              </div>
              <div className="text-center p-4 bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 hover-lift">
                <div className="text-2xl mb-2">🚚</div>
                <h4 className="font-bold text-gray-800">Türkiye Geneli</h4>
                <p className="text-sm text-gray-600">Kargo ile alım-teslim</p>
              </div>
              <div className="text-center p-4 bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 hover-lift">
                <div className="text-2xl mb-2">⚡</div>
                <h4 className="font-bold text-gray-800">Hızlı Çözüm</h4>
                <p className="text-sm text-gray-600">2-5 iş günü teslimat</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
          {advantages.map((advantage, index) => {
            const IconComponent = advantage.icon;
            return (
              <div
                key={index}
                className="p-8 bg-white rounded-2xl hover:bg-blue-50 transition-all duration-500 hover:shadow-2xl group relative overflow-hidden border border-gray-100 hover:border-blue-200 animate-fade-in-up hover-lift"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${advantage.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                
                {/* Floating Background Element */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-100/20 rounded-full blur-xl group-hover:bg-blue-200/30 transition-all duration-300"></div>
                
                <div className={`bg-gradient-to-br ${advantage.color} w-16 h-16 rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-all duration-300 relative`}>
                  <IconComponent className="text-white" size={28} />
                  <div className="absolute inset-0 bg-white/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-800 transition-colors duration-300">
                  {advantage.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                  {advantage.description}
                </p>
                
                {/* Hover Effect Line */}
                <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-blue-500 to-blue-600 group-hover:w-full transition-all duration-500"></div>
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="mt-16 gradient-animated text-white p-12 rounded-2xl text-center relative overflow-hidden animate-fade-in-up hover-lift">
          {/* Floating Elements */}
          <div className="absolute top-4 left-4 w-16 h-16 bg-white/10 rounded-full blur-xl animate-float"></div>
          <div className="absolute bottom-4 right-4 w-20 h-20 bg-yellow-400/20 rounded-full blur-xl animate-float" style={{animationDelay: '2s'}}></div>
          
          <h3 className="text-3xl md:text-4xl font-bold mb-6 relative">
            Hemen Ücretsiz Keşif Talep Edin!
          </h3>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto relative">
            Ev aletinizin durumunu ücretsiz değerlendiriyoruz. 
            Size en uygun çözümü sunmak için hemen iletişime geçin.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center relative">
            <a
              href="tel:+905455823441"
              className="bg-gradient-to-r from-yellow-500 to-yellow-400 text-blue-900 px-8 py-4 rounded-xl font-bold text-lg hover:from-yellow-400 hover:to-yellow-300 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl animate-pulse-glow"
            >
              0545 582 34 41
            </a>
            <a
              href="https://wa.me/905551234567"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-green-600 to-green-700 text-white px-8 py-4 rounded-xl font-bold text-lg hover:from-green-700 hover:to-green-800 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
            >
              WhatsApp'tan Yazın
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}