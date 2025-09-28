import { 
  Refrigerator, 
  WashingMachine, 
  Coffee, 
  Tv, 
  Microwave,
  Fan,
  Lightbulb,
  Cpu,
  Sparkles
} from 'lucide-react';

const services = [
  {
    icon: Refrigerator,
    title: 'Beyaz Eşya Tamiri',
    description: 'Buzdolabı, çamaşır makinesi, bulaşık makinesi tamiri',
    features: ['Kompresör tamiri', 'Motor değişimi', 'Termostat onarımı']
  },
  {
    icon: Coffee,
    title: 'Küçük Ev Aletleri',
    description: 'Mikser, blender, kahve makinesi, ütü tamiri',
    features: ['Motor tamiri', 'Isıtıcı değişimi', 'Elektronik kart onarımı']
  },
  {
    icon: Tv,
    title: 'Elektronik Cihazlar',
    description: 'TV, müzik sistemi, hoparlör tamiri',
    features: ['Ekran tamiri', 'Ses sistemi onarımı', 'Kart tamiri']
  },
  {
    icon: Microwave,
    title: 'Mutfak Aletleri',
    description: 'Mikrodalga, fırın, ocak tamiri',
    features: ['Magnetron değişimi', 'Isıtıcı tamiri', 'Kontrol paneli']
  },
  {
    icon: Fan,
    title: 'Isıtma & Soğutma',
    description: 'Vantilatör, klima, ısıtıcı tamiri',
    features: ['Fan motoru', 'Termostat', 'Filtre değişimi']
  },
  {
    icon: Cpu,
    title: 'Elektronik Kartlar',
    description: 'Kumanda, elektronik devre tamiri',
    features: ['Lehimleme', 'Kart tamiri', 'Sensör değişimi']
  }
];

export default function Services() {
  return (
    <section id="hizmetler" className="py-20 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-64 h-64 bg-blue-100/30 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-yellow-100/20 rounded-full blur-3xl animate-float" style={{animationDelay: '3s'}}></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-600 px-4 py-2 rounded-full mb-4">
            <Sparkles size={16} />
            <span className="text-sm font-medium">Uzman Hizmetlerimiz</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 to-blue-800 bg-clip-text text-transparent mb-6">
            Profesyonel Tamir Hizmetlerimiz
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Arçelik'ten Bosch'a, Siemens'ten Beko'ya kadar tüm markaların 
            küçük ev aletlerini uzman teknisyenlerimizle tamir ediyoruz
          </p>
        </div>


        {/* Brand Logos Section */}
        <div className="mb-16 animate-fade-in-up">
          <h3 className="text-2xl font-bold text-center text-gray-800 mb-8">
            Çalıştığımız Markalar
          </h3>
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8 items-center">
              <div className="text-center hover:scale-110 transition-transform duration-300 group">
                <div className="bg-white p-4 rounded-xl shadow-md group-hover:shadow-xl transition-all duration-300 border border-gray-100 group-hover:border-red-200">
                  <img 
                    src="/photos/arcelik.png" 
                    alt="Arçelik Logo" 
                    className="w-full h-12 object-contain mx-auto mb-2"
                  />
                  <div className="text-xs font-medium text-gray-600 group-hover:text-red-600 transition-colors duration-300"></div>
                </div>
              </div>
              <div className="text-center hover:scale-110 transition-transform duration-300 group">
                <div className="bg-white p-4 rounded-xl shadow-md group-hover:shadow-xl transition-all duration-300 border border-gray-100 group-hover:border-blue-200">
                  <img 
                    src="/photos/bosch.png" 
                    alt="Bosch Logo" 
                    className="w-full h-12 object-contain mx-auto mb-2"
                  />
                  <div className="text-xs font-medium text-gray-600 group-hover:text-blue-600 transition-colors duration-300"></div>
                </div>
              </div>
              <div className="text-center hover:scale-110 transition-transform duration-300 group">
                <div className="bg-white p-4 rounded-xl shadow-md group-hover:shadow-xl transition-all duration-300 border border-gray-100 group-hover:border-gray-200">
                  <img 
                    src="/photos/sıemens.png" 
                    alt="Siemens Logo" 
                    className="w-full h-12 object-contain mx-auto mb-2"
                  />
                  <div className="text-xs font-medium text-gray-600 group-hover:text-gray-700 transition-colors duration-300"></div>
                </div>
              </div>
              <div className="text-center hover:scale-110 transition-transform duration-300 group">
                <div className="bg-white p-4 rounded-xl shadow-md group-hover:shadow-xl transition-all duration-300 border border-gray-100 group-hover:border-green-200">
                  <img 
                    src="/photos/beko.jpg" 
                    alt="Beko Logo" 
                    className="w-full h-12 object-contain mx-auto mb-2"
                  />
                  <div className="text-xs font-medium text-gray-600 group-hover:text-green-600 transition-colors duration-300"></div>
                </div>
              </div>
              <div className="text-center hover:scale-110 transition-transform duration-300 group">
                <div className="bg-white p-4 rounded-xl shadow-md group-hover:shadow-xl transition-all duration-300 border border-gray-100 group-hover:border-purple-200">
                  <img 
                    src="/photos/vestel.png" 
                    alt="Vestel Logo" 
                    className="w-full h-12 object-contain mx-auto mb-2"
                  />
                  <div className="text-xs font-medium text-gray-600 group-hover:text-purple-600 transition-colors duration-300"></div>
                </div>
              </div>
              <div className="text-center hover:scale-110 transition-transform duration-300 group">
                <div className="bg-white p-4 rounded-xl shadow-md group-hover:shadow-xl transition-all duration-300 border border-gray-100 group-hover:border-orange-200">
                  <img 
                    src="/photos/profilo.png" 
                    alt="Profilo Logo" 
                    className="w-full h-12 object-contain mx-auto mb-2"
                  />
                  <div className="text-xs font-medium text-gray-600 group-hover:text-orange-600 transition-colors duration-300"></div>
                </div>
              </div>
              <div className="text-center hover:scale-110 transition-transform duration-300 group">
                <div className="bg-white p-4 rounded-xl shadow-md group-hover:shadow-xl transition-all duration-300 border border-gray-100 group-hover:border-indigo-200">
                  <img 
                    src="/photos/samsung.png" 
                    alt="Samsung Logo" 
                    className="w-full h-12 object-contain mx-auto mb-2"
                  />
                  <div className="text-xs font-medium text-gray-600 group-hover:text-indigo-600 transition-colors duration-300"></div>
                </div>
              </div>
              <div className="text-center hover:scale-110 transition-transform duration-300 group">
                <div className="bg-white p-4 rounded-xl shadow-md group-hover:shadow-xl transition-all duration-300 border border-gray-100 group-hover:border-pink-200">
                  <img 
                    src="/photos/lg.png" 
                    alt="LG Logo" 
                    className="w-full h-12 object-contain mx-auto mb-2"
                  />
                  <div className="text-xs font-medium text-gray-600 group-hover:text-pink-600 transition-colors duration-300"></div>
                </div>
              </div>
            </div>
            <p className="text-center text-gray-600 mt-6 text-sm">
              Ve daha birçok marka... Markanız listede yoksa endişelenmeyin, bize ulaşın!
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl hover:bg-blue-50 transition-all duration-500 hover:shadow-2xl transform hover:-translate-y-4 group relative overflow-hidden border border-gray-100 hover:border-blue-200 animate-fade-in-up hover-lift"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Floating Icon Background */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-100/20 rounded-full blur-xl group-hover:bg-blue-200/30 transition-all duration-300"></div>
                
                <div className="flex items-center mb-6">
                  <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-4 rounded-xl group-hover:from-blue-700 group-hover:to-blue-800 transition-all duration-300 shadow-lg group-hover:shadow-xl transform group-hover:scale-110 relative">
                    <IconComponent className="text-white" size={28} />
                    <div className="absolute inset-0 bg-white/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 ml-4 group-hover:text-blue-800 transition-colors duration-300">
                    {service.title}
                  </h3>
                </div>

                <p className="text-gray-600 mb-6 group-hover:text-gray-700 transition-colors duration-300">
                  {service.description}
                </p>

                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                      <Lightbulb size={14} className="text-yellow-500 mr-2 flex-shrink-0 animate-pulse" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <a
                    href="tel:+905455823441"
                    className="text-blue-600 font-medium hover:text-blue-700 transition-all duration-300 inline-flex items-center gap-2 group-hover:gap-3"
                  >
                    Ücretsiz Keşif İsteyin 
                    <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-600 via-blue-700 to-blue-600 text-white p-8 rounded-2xl text-center relative overflow-hidden animate-fade-in-up hover-lift">
          {/* Animated Background */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse"></div>
          
          <h3 className="text-2xl md:text-3xl font-bold mb-4 relative">
            Cihazınız Listede Yok mu?
          </h3>
          <p className="text-blue-100 mb-6 text-lg relative">
            Endişelenmeyin! Tüm küçük ev aletleri tamiri konusunda uzmanız. 
            Bize ulaşın, size yardımcı olalım.
          </p>
          <a
            href="tel:+905455823441"
            className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 hover:shadow-lg relative animate-pulse-glow"
          >
            0545 582 34 41
          </a>
        </div>
      </div>
    </section>
  );
}