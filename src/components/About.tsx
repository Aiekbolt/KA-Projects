import { Users, Award, Shield, Clock, TrendingUp, CheckCircle } from 'lucide-react';

const stats = [
  { icon: Users, number: '500+', label: 'Mutlu Müşteri', color: 'from-blue-500 to-blue-600' },
  { icon: Award, number: '15', label: 'Yıl Deneyim', color: 'from-yellow-500 to-yellow-600' },
  { icon: Shield, number: '%98', label: 'Başarı Oranı', color: 'from-green-500 to-green-600' },
  { icon: Clock, number: '24', label: 'Saat Destek', color: 'from-purple-500 to-purple-600' }
];

export default function About() {
  return (
    <section id="hakkimizda" className="py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-40 left-0 w-96 h-96 bg-blue-100/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-0 w-80 h-80 bg-yellow-100/30 rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="animate-slide-in-left">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-600 px-4 py-2 rounded-full mb-6">
              <TrendingUp size={16} />
              <span className="text-sm font-medium">Güvenilir Deneyim</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              2009'dan Bu Yana
              <span className="block bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">Türkiye'de Güvenilir Tamir</span>
            </h2>
            
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              15 yılı aşkın süredir Türkiye'de küçük ev aletleri tamiri alanında 
              hizmet veren firmamız, tüm markaların cihazlarını tamir eden uzman 
              teknisyen kadrosu ile müşteri memnuniyetini ön planda tutuyor.
            </p>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Arçelik, Bosch, Siemens, Beko, Vestel ve daha birçok markanın orijinal 
              yedek parçalarını kullanarak şeffaf fiyatlandırma ile hizmet veriyoruz. 
              Türkiye'nin her yerinden gelen müşterilerimize en son teknolojiden 
              klasik modellere kadar geniş bir yelpazede çözüm sunuyoruz.
            </p>

            {/* Key Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="flex items-center gap-3 p-3 bg-white rounded-lg shadow-sm hover-lift">
                <CheckCircle className="text-green-500" size={20} />
                <span className="text-gray-700 font-medium">Orijinal Yedek Parça</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white rounded-lg shadow-sm hover-lift">
                <CheckCircle className="text-green-500" size={20} />
                <span className="text-gray-700 font-medium">6 Ay Garanti</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white rounded-lg shadow-sm hover-lift">
                <CheckCircle className="text-green-500" size={20} />
                <span className="text-gray-700 font-medium">Şeffaf Fiyatlandırma</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white rounded-lg shadow-sm hover-lift">
                <CheckCircle className="text-green-500" size={20} />
                <span className="text-gray-700 font-medium">Hızlı Teslimat</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+905455823441"
                className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-xl font-medium hover:from-blue-700 hover:to-blue-800 transition-all duration-300 text-center transform hover:scale-105 hover:shadow-lg"
              >
                Hemen Ara
              </a>
              <button
                onClick={() => {
                  const element = document.getElementById('iletisim');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-xl font-medium hover:bg-blue-600 hover:text-white transition-all duration-300 text-center transform hover:scale-105"
              >
                İletişime Geç
              </button>
            </div>
          </div>

          <div className="relative animate-slide-in-right">
            <img
              src="/photos/gorsel2.jpg"
              alt="Deneyimli teknisyen cihaz tamiri yapıyor"
              className="rounded-2xl shadow-2xl w-full h-[500px] object-cover hover-lift border-4 border-white"
            />
            
            {/* Glowing Effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-400/20 to-yellow-400/20 blur-xl -z-10"></div>
            
            {/* Experience Badge */}
            <div className="absolute top-8 right-8 bg-gradient-to-r from-yellow-500 to-yellow-400 text-black p-6 rounded-xl shadow-2xl hover-lift animate-pulse-glow">
              <div className="text-3xl font-bold">15+</div>
              <div className="text-sm font-medium">Yıl Deneyim</div>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full animate-ping"></div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8 animate-fade-in-up">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className="text-center animate-scale-in" style={{animationDelay: `${index * 0.1}s`}}>
                <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover-lift group relative overflow-hidden">
                  {/* Background Gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                  
                  <div className={`bg-gradient-to-br ${stat.color} w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="text-white" size={28} />
                  </div>
                  <div className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-blue-800 bg-clip-text text-transparent mb-2">{stat.number}</div>
                  <div className="text-gray-600 font-medium text-lg">{stat.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}