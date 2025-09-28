import { useState } from 'react';
import { Menu, X, Phone, MapPin, Zap, MessageSquare } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <>
      {/* Top Contact Bar */}
      <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-600 text-white py-2 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse"></div>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center text-sm">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Phone size={14} className="animate-pulse" />
              <a href="tel:+905455823441" className="hover:text-yellow-300 transition-all duration-300 hover:scale-105">
                0545 582 34 41
              </a>
            </div>
            <div className="flex items-center gap-1">
              <MapPin size={14} className="text-yellow-300" />
              <span>Gebze/Kocaeli</span>
            </div>
          </div>
          <div className="mt-1 sm:mt-0">
            <span>7 Gün 09:00-20:00</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header className="h-20 sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-xl border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div className="flex justify-between items-center h-full">
            <div className="relative h-full flex items-center">
              <img 
                src="/photos/logo.png" 
                alt="TamirMerkezi Logo"
                className="absolute top-1/2 -translate-y-1/2 h-32 w-auto z-10"
              />
              <div className="ml-36 text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                Mercan Gebze Teknik Servisi
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <button
                onClick={() => scrollToSection('anasayfa')}
                className="text-gray-700 hover:text-blue-600 font-medium transition-all duration-300 hover:scale-105 relative group"
              >
                Ana Sayfa
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
              </button>
              <button
                onClick={() => scrollToSection('hizmetler')}
                className="text-gray-700 hover:text-blue-600 font-medium transition-all duration-300 hover:scale-105 relative group"
              >
                Hizmetlerimiz
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
              </button>
              <button
                onClick={() => scrollToSection('hakkimizda')}
                className="text-gray-700 hover:text-blue-600 font-medium transition-all duration-300 hover:scale-105 relative group"
              >
                Hakkımızda
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
              </button>
              <button
                onClick={() => scrollToSection('neden-biz')}
                className="text-gray-700 hover:text-blue-600 font-medium transition-all duration-300 hover:scale-105 relative group"
              >
                Neden Biz
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
              </button>
              <button
                onClick={() => scrollToSection('iletisim')}
                className="text-gray-700 hover:text-blue-600 font-medium transition-all duration-300 hover:scale-105 relative group"
              >
                İletişim
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
              </button>
            </nav>

            <div className="hidden md:flex items-center gap-4">
              <a
                href="tel:+905455823441"
                className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300 font-medium transform hover:scale-105 hover:shadow-lg animate-pulse-glow"
              >
                Hemen Ara
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 hover:text-blue-600"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md shadow-2xl border-t border-gray-200 z-40 animate-fade-in-up">
              <nav className="flex flex-col p-6 space-y-1">
                <button
                  onClick={() => scrollToSection('anasayfa')}
                  className="text-gray-800 hover:text-blue-600 hover:bg-blue-50 font-medium text-left py-3 px-4 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-sm"
                >
                  Ana Sayfa
                </button>
                <button
                  onClick={() => scrollToSection('hizmetler')}
                  className="text-gray-800 hover:text-blue-600 hover:bg-blue-50 font-medium text-left py-3 px-4 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-sm"
                >
                  Hizmetlerimiz
                </button>
                <button
                  onClick={() => scrollToSection('hakkimizda')}
                  className="text-gray-800 hover:text-blue-600 hover:bg-blue-50 font-medium text-left py-3 px-4 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-sm"
                >
                  Hakkımızda
                </button>
                <button
                  onClick={() => scrollToSection('neden-biz')}
                  className="text-gray-800 hover:text-blue-600 hover:bg-blue-50 font-medium text-left py-3 px-4 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-sm"
                >
                  Neden Biz
                </button>
                <button
                  onClick={() => scrollToSection('iletisim')}
                  className="text-gray-800 hover:text-blue-600 hover:bg-blue-50 font-medium text-left py-3 px-4 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-sm"
                >
                  İletişim
                </button>
                
                {/* Divider */}
                <div className="border-t border-gray-200 my-4"></div>
                
                {/* Call Button */}
                <a
                  href="tel:+905455823441"
                  className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-4 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 font-bold text-center transform hover:scale-105 hover:shadow-lg animate-pulse-glow flex items-center justify-center gap-2"
                >
                  <Phone size={20} />
                  Hemen Ara
                </a>
                
                {/* WhatsApp Button */}
                <a
                  href="https://wa.me/905455823441"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-4 rounded-xl hover:from-green-700 hover:to-green-800 transition-all duration-300 font-bold text-center transform hover:scale-105 hover:shadow-lg flex items-center justify-center gap-2"
                >
                  <MessageSquare size={20} />
                  WhatsApp
                </a>
              </nav>
            </div>
          )}
        </div>
      </header>
    </>
  );
}