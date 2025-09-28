import { Phone, MapPin, Facebook, Instagram } from 'lucide-react';
import { useState } from 'react';
import PrivacyPolicy from './PrivacyPolicy';
import TermsOfService from './TermsOfService';
import CookiePolicy from './CookiePolicy';

export default function Footer() {
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false);
  const [showTermsOfService, setShowTermsOfService] = useState(false);
  const [showCookiePolicy, setShowCookiePolicy] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="relative flex items-center gap-3 mb-4 h-16">
              <img 
                src="/photos/logo.png" 
                alt="TamirMerkezi Logo" 
                className="absolute top-1/2 -translate-y-1/2 h-20 w-auto z-10"
              />
              <div className="ml-24 text-2xl font-bold text-white">
                Mercan Gebze Teknik Servisi
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              15 yıllık deneyimimizle İstanbul'da küçük ev aletleri tamiri alanında güvenilir hizmet sunuyoruz.
            </p>
            
            {/* Social Media */}
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/gebze.teknik.servis.2023" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Facebook size={24} />
              </a>
              <a href="https://www.instagram.com/mercanteknikservis41/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Instagram size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">Hızlı Bağlantılar</h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => scrollToSection('anasayfa')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Ana Sayfa
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('hizmetler')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Hizmetlerimiz
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('hakkimizda')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Hakkımızda
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('neden-biz')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Neden Biz
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('iletisim')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  İletişim
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6">Hizmetlerimiz</h3>
            <ul className="space-y-3 text-gray-300">
              <li>Beyaz Eşya Tamiri</li>
              <li>Küçük Ev Aletleri</li>
              <li>Elektronik Cihazlar</li>
              <li>Mutfak Aletleri</li>
              <li>Isıtma & Soğutma</li>
              <li>Elektronik Kartlar</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6">İletişim</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <Phone className="text-blue-400" size={18} />
                <a 
                  href="tel:+905455823441"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  0545 582 34 41
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="text-blue-400" size={18} />
                <span className="text-gray-300">
                  Köşklü Çeşme, Yeni Bağdat Cd. No:238, 41400 Gebze/Kocaeli
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 Mercan Gebze Teknik Servisi. Tüm hakları saklıdır.
          </p>
          <div className="mt-4 md:mt-0 flex space-x-6 text-sm text-gray-400">
            <button 
              onClick={() => setShowPrivacyPolicy(true)}
              className="hover:text-white transition-colors"
            >
              Gizlilik Politikası
            </button>
            <button 
              onClick={() => setShowTermsOfService(true)}
              className="hover:text-white transition-colors"
            >
              Kullanım Şartları
            </button>
            <button 
              onClick={() => setShowCookiePolicy(true)}
              className="hover:text-white transition-colors"
            >
              Çerez Politikası
            </button>
          </div>
        </div>
      </div>

      {/* Modals */}
      {showPrivacyPolicy && (
        <PrivacyPolicy onClose={() => setShowPrivacyPolicy(false)} />
      )}
      {showTermsOfService && (
        <TermsOfService onClose={() => setShowTermsOfService(false)} />
      )}
      {showCookiePolicy && (
        <CookiePolicy onClose={() => setShowCookiePolicy(false)} />
      )}
    </footer>
  );
}