import { Phone, Mail, MapPin, Clock, MessageSquare, Zap, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="iletisim" className="py-20 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-0 w-96 h-96 bg-blue-100/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 left-0 w-80 h-80 bg-green-100/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }}></div>
        <Zap className="absolute top-40 left-20 text-yellow-300/30 animate-pulse" size={24} />
        <Send className="absolute bottom-40 right-20 text-blue-300/30 animate-bounce" size={20} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-600 px-4 py-2 rounded-full mb-6">
            <MessageSquare size={16} />
            <span className="text-sm font-medium">İletişim</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 to-blue-800 bg-clip-text text-transparent mb-6">
            Bize Ulaşın
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Türkiye'nin her yerinden tüm markaların ev aletleri için bizimle iletişime geçin.
            Ücretsiz keşif ve profesyonel hizmet için yanınızdayız.
          </p>
        </div>

        {/* Turkey Service Coverage */}
        <div className="mb-16 animate-fade-in-up">
          <div className="bg-gradient-to-r from-green-50 to-blue-50 p-8 rounded-2xl border border-green-100">
            <h3 className="text-2xl font-bold text-center text-gray-800 mb-6">
              🇹🇷 Türkiye Geneli Hizmet Veriyoruz
            </h3>
            <div className="grid md:grid-cols-4 gap-4 text-center">
              {[
                { icon: '🏙️', city: 'İstanbul', note: 'Aynı gün servis' },
                { icon: '🚚', city: 'Ankara', note: 'Kargo servisi' },
                { icon: '⚡', city: 'İzmir', note: 'Hızlı teslimat' },
                { icon: '🌟', city: 'Tüm Türkiye', note: 'Güvenli kargo' },
              ].map((item, idx) => (
                <div key={idx} className="p-4 bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 hover-lift">
                  <div className="text-xl mb-2">{item.icon}</div>
                  <div className="font-bold text-gray-800">{item.city}</div>
                  <div className="text-sm text-gray-600">{item.note}</div>
                </div>
              ))}
            </div>
            <p className="text-center text-gray-600 mt-6">
              <strong>Özel Not:</strong> Türkiye'nin her yerinden kargo ile cihaz kabul ediyoruz.
              Arçelik, Bosch, Siemens, Beko, Vestel, Profilo ve tüm markaların tamiri için bize ulaşın!
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div className="animate-slide-in-left">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-2">
              <Phone className="text-blue-600" size={24} />
              İletişim Bilgileri
            </h3>

            <div className="space-y-6">
              {/* Telefon */}
              <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 hover-lift group">
                <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-4 rounded-xl flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <Phone className="text-white" size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-2 text-lg">Telefon</h4>
                  <a
                    href="tel:+905455823441"
                    className="text-blue-600 font-medium hover:text-blue-700 text-xl transition-all duration-300 hover:scale-105"
                  >
                    0545 582 34 41
                  </a>
                  <p className="text-gray-600 text-sm mt-1">7 Gün 09:00-20:00</p>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 hover-lift group">
                <div className="bg-gradient-to-br from-green-600 to-green-700 p-4 rounded-xl flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <MessageSquare className="text-white" size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-2 text-lg">WhatsApp</h4>
                  <a
                    href="https://wa.me/905551234567"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-green-600 font-medium hover:text-green-700 text-xl transition-all duration-300 hover:scale-105"
                  >
                    +90 555 123 45 67
                  </a>
                  <p className="text-gray-600 text-sm mt-1">24 saat mesaj atabilirsiniz</p>
                </div>
              </div>
              {/* Çalışma Saatleri */}
              <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 hover-lift group">
                <div className="bg-gradient-to-br from-orange-600 to-orange-700 p-4 rounded-xl flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <Clock className="text-white" size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-2 text-lg">Çalışma Saatleri</h4>
                  <div className="text-gray-700 text-lg">
                    <p><strong>Her Gün:</strong> 09:00 - 20:00</p>
                    <p><strong>Hafta Sonu:</strong> Açık</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Map and CTA */}
          <div className="animate-slide-in-right">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-2">
              <MapPin className="text-blue-600" size={24} />
              Konum & Hızlı İletişim
            </h3>

            {/* Google Maps Embed */}
            <div className="bg-gray-200 rounded-2xl overflow-hidden mb-8 shadow-lg hover:shadow-xl transition-shadow duration-300 hover-lift">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3020.468838734046!2d29.4127467!3d40.79569010000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cadf509a91b737%3A0x8222c182657faff!2sMercan%20Gebze%20Teknik%20Servis%20%26%20K%C3%BC%C3%A7%C3%BCk%20Ev%20Aletleri%20Tamir%20Merkezi!5e0!3m2!1str!2str!4v1759083316574!5m2!1str!2str"
                width="100%"
                height="350"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mercan Gebze Teknik Servis & Küçük Ev Aletleri Tamir Merkezi"
              />
            </div>

            {/* Quick Contact Buttons */}
            <div className="space-y-4">
              <a
                href="tel:+905455823441"
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white p-5 rounded-xl font-bold text-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300 flex items-center justify-center gap-3 transform hover:scale-105 hover:shadow-lg animate-pulse-glow"
              >
                <Phone size={28} />
                Hemen Ara: 0545 582 34 41
              </a>

              <a
                href="https://wa.me/905551234567"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white p-5 rounded-xl font-bold text-lg hover:from-green-700 hover:to-green-800 transition-all duration-300 flex items-center justify-center gap-3 transform hover:scale-105 hover:shadow-lg"
              >
                <MessageSquare size={28} />
                WhatsApp'tan Yazın
              </a>
            </div>
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="mt-16 bg-gradient-to-r from-yellow-50 to-orange-50 border-l-4 border-yellow-400 p-8 rounded-r-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 animate-fade-in-up hover-lift">
          <div className="flex items-start gap-4">
            <div className="bg-yellow-400 p-3 rounded-full flex-shrink-0">
              <Zap className="text-yellow-900" size={24} />
            </div>
            <div className="ml-3">
              <p className="text-xl text-yellow-800 font-bold mb-2">
                <strong>Acil Durum:</strong> Ev aletiniz tehlikeli bir arıza yaşıyorsa hemen arayın!
              </p>
              <p className="text-yellow-700 text-lg">
                Güvenliğiniz için cihazı derhal elektrikten ayırın ve bizi arayın.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
