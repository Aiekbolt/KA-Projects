import { Star, Quote, Heart, ThumbsUp, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';

const testimonials = [
  {
    name: 'Mehmet Özkan',
    location: 'Gebze/Kocaeli',
    text: 'Bosch bulaşık makinem bozulmuştu, aynı gün gelip aldılar. 2 gün sonra tertemiz çalışır halde teslim ettiler. Türkiye\'nin en iyisi!',
    rating: 5,
    service: 'Bosch Bulaşık Makinesi'
  },
  {
    name: 'Ayşe Demir',
    location: 'Darıca/Kocaeli',
    text: 'Arçelik kahve makinem için birkaç yere gittim ama çözemediler. Burası hem uygun fiyata hem de garantili tamir etti.',
    rating: 5,
    service: 'Arçelik Kahve Makinesi'
  },
  {
    name: 'Ali Yılmaz',
    location: 'İzmit/Kocaeli',
    text: '15 yıllık Siemens mikrodalga fırınım vardı, başka yerlerde "değmez" dediler. Buraya getirdim, mükemmel tamir ettiler!',
    rating: 5,
    service: 'Siemens Mikrodalga'
  },
  {
    name: 'Fatma Kaya',
    location: 'Pendik/İstanbul',
    text: 'Beko çamaşır makinem bozulmuştu. Pendik\'ten Gebze\'ye getirdim, çok profesyonel hizmet aldım. Kesinlikle tavsiye ederim!',
    rating: 5,
    service: 'Beko Çamaşır Makinesi'
  },
  {
    name: 'Hasan Çelik',
    location: 'Kartal/İstanbul',
    text: 'Vestel mikserim arızalanmıştı. Kartal\'dan Gebze\'ye kadar geldim ama değdi. Çok kaliteli işçilik, kesinlikle memnunum.',
    rating: 5,
    service: 'Vestel Mikser'
  },
  {
    name: 'Zeynep Aktaş',
    location: 'Dilovası/Kocaeli',
    text: 'Profilo ütüm bozulmuştu, Dilovası\'ndan Gebze\'ye getirdim. Fiyatları makul, işçilikleri mükemmel. Çok memnun kaldım.',
    rating: 5,
    service: 'Profilo Ütü'
  }
];

export default function Testimonials() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
  };

  // Calculate visible testimonials (show 3 on desktop, 1 on mobile)
  const getVisibleTestimonials = () => {
    const isMobile = window.innerWidth < 768;
    const visibleCount = isMobile ? 1 : 3;
    const visible = [];
    
    for (let i = 0; i < visibleCount; i++) {
      const index = (currentSlide + i) % testimonials.length;
      visible.push({ ...testimonials[index], originalIndex: index });
    }
    
    return visible;
  };

  const [visibleTestimonials, setVisibleTestimonials] = useState(getVisibleTestimonials());

  useEffect(() => {
    const handleResize = () => {
      setVisibleTestimonials(getVisibleTestimonials());
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [currentSlide]);

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-80 h-80 bg-yellow-100/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-100/20 rounded-full blur-3xl animate-float" style={{animationDelay: '4s'}}></div>
        <Heart className="absolute top-40 right-20 text-red-300/30 animate-pulse" size={24} />
        <ThumbsUp className="absolute bottom-40 left-20 text-green-300/30 animate-bounce" size={20} />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-600 px-4 py-2 rounded-full mb-6">
            <Star size={16} />
            <span className="text-sm font-medium">Müşteri Yorumları</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 to-blue-800 bg-clip-text text-transparent mb-6">
            Müşterilerimiz Ne Diyor?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            500'den fazla mutlu müşterimizin deneyimlerini keşfedin. 
            Güvenilir tamir hizmeti için doğru adrestesiniz.
          </p>
        </div>

        {/* Slider Container */}
        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white shadow-lg hover:shadow-xl p-3 rounded-full transition-all duration-300 transform hover:scale-110 group"
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
          >
            <ChevronLeft className="text-blue-600 group-hover:text-blue-700" size={24} />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white shadow-lg hover:shadow-xl p-3 rounded-full transition-all duration-300 transform hover:scale-110 group"
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
          >
            <ChevronRight className="text-blue-600 group-hover:text-blue-700" size={24} />
          </button>

          {/* Testimonials Slider */}
          <div className="mx-12">
            <div className="grid md:grid-cols-3 gap-8 transition-all duration-500 ease-in-out">
              {visibleTestimonials.map((testimonial, index) => (
                <div
                  key={`${testimonial.originalIndex}-${index}`}
                  className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 relative group overflow-hidden border border-gray-100 hover:border-yellow-200 animate-fade-in-up hover-lift"
                  style={{animationDelay: `${index * 0.1}s`}}
                >
                  {/* Background Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-yellow-50/50 to-blue-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Floating Quote */}
                  <Quote className="text-blue-600 opacity-20 absolute top-4 right-4 group-hover:opacity-40 transition-opacity duration-300 group-hover:scale-110 transform" size={32} />
                  
                  <div className="flex items-center mb-4 relative">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="text-yellow-500 fill-current group-hover:scale-110 transition-transform duration-300" size={20} style={{animationDelay: `${i * 0.1}s`}} />
                    ))}
                  </div>

                  <p className="text-gray-700 mb-6 leading-relaxed relative group-hover:text-gray-800 transition-colors duration-300">
                    "{testimonial.text}"
                  </p>

                  <div className="border-t pt-4 relative">
                    <div className="font-bold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600 mb-2">{testimonial.location}</div>
                    <div className="text-xs text-blue-600 font-medium bg-blue-50 inline-block px-3 py-1 rounded-full group-hover:bg-blue-100 transition-colors duration-300">
                      {testimonial.service}
                    </div>
                  </div>
                  
                  {/* Hover Effect Border */}
                  <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-yellow-400 to-blue-500 group-hover:w-full transition-all duration-500"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'bg-blue-600 w-8' 
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                onMouseEnter={() => setIsAutoPlaying(false)}
                onMouseLeave={() => setIsAutoPlaying(true)}
              />
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-16 text-center animate-fade-in-up">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-10 rounded-2xl inline-block relative overflow-hidden hover-lift">
            {/* Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse"></div>
            
            <div className="text-5xl font-bold mb-4 relative">4.9/5</div>
            <div className="text-blue-100 mb-4">Ortalama Memnuniyet</div>
            <div className="flex justify-center relative">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="text-yellow-400 fill-current mx-1 animate-pulse hover:scale-125 transition-transform duration-300" size={28} style={{animationDelay: `${i * 0.2}s`}} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}