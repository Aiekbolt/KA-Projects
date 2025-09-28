import { Cookie, Settings, Eye, Shield, ArrowLeft, Info } from 'lucide-react';

interface CookiePolicyProps {
  onClose: () => void;
}

export default function CookiePolicy({ onClose }: CookiePolicyProps) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-600 to-orange-700 text-white p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Cookie size={28} />
              <h1 className="text-2xl font-bold">Çerez Politikası</h1>
            </div>
            <button
              onClick={onClose}
              className="bg-white/20 hover:bg-white/30 p-2 rounded-full transition-all duration-300"
            >
              <ArrowLeft size={20} />
            </button>
          </div>
          <p className="text-orange-100 mt-2">Son güncelleme: 1 Ocak 2024</p>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          <div className="prose max-w-none">
            <div className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded-r-lg mb-6">
              <p className="text-orange-800 font-medium">
                Bu çerez politikası, web sitemizde hangi çerezleri kullandığımızı, 
                neden kullandığımızı ve nasıl kontrol edebileceğinizi açıklar.
              </p>
            </div>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Info className="text-orange-600" size={20} />
                Çerez Nedir?
              </h2>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-700 mb-3">
                  Çerezler, web sitelerinin daha iyi çalışması için bilgisayarınızda saklanan 
                  küçük metin dosyalarıdır. Bu dosyalar size daha iyi bir deneyim sunmamızı sağlar.
                </p>
                <div className="bg-blue-100 p-3 rounded-lg">
                  <p className="text-blue-800 text-sm">
                    <strong>Örnek:</strong> Dil tercihinizi hatırlamamız, form bilgilerinizi 
                    kaydetmemiz veya site performansını ölçmemiz için çerezler kullanırız.
                  </p>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Settings className="text-orange-600" size={20} />
                Çerez Türleri
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
                  <h3 className="font-semibold text-green-800 mb-2 flex items-center gap-2">
                    <Shield size={16} />
                    Zorunlu Çerezler
                  </h3>
                  <p className="text-sm text-green-700 mb-2">
                    Web sitesinin çalışması için gerekli çerezler
                  </p>
                  <ul className="text-xs text-green-600 space-y-1">
                    <li>• Oturum yönetimi</li>
                    <li>• Güvenlik</li>
                    <li>• Temel işlevsellik</li>
                    <li>• Form verileri</li>
                  </ul>
                </div>

                <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                  <h3 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
                    <Eye size={16} />
                    Analitik Çerezler
                  </h3>
                  <p className="text-sm text-blue-700 mb-2">
                    Site kullanımını anlamamız için
                  </p>
                  <ul className="text-xs text-blue-600 space-y-1">
                    <li>• Ziyaretçi sayısı</li>
                    <li>• Sayfa görüntülemeleri</li>
                    <li>• Kullanıcı davranışları</li>
                    <li>• Site performansı</li>
                  </ul>
                </div>

                <div className="bg-purple-50 border border-purple-200 p-4 rounded-lg">
                  <h3 className="font-semibold text-purple-800 mb-2">Fonksiyonel Çerezler</h3>
                  <p className="text-sm text-purple-700 mb-2">
                    Gelişmiş özellikler için
                  </p>
                  <ul className="text-xs text-purple-600 space-y-1">
                    <li>• Dil tercihleri</li>
                    <li>• Tema ayarları</li>
                    <li>• Konum bilgisi</li>
                    <li>• Kişiselleştirme</li>
                  </ul>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
                  <h3 className="font-semibold text-yellow-800 mb-2">Pazarlama Çerezleri</h3>
                  <p className="text-sm text-yellow-700 mb-2">
                    Size uygun içerik sunmak için
                  </p>
                  <ul className="text-xs text-yellow-600 space-y-1">
                    <li>• Reklam kişiselleştirme</li>
                    <li>• Sosyal medya entegrasyonu</li>
                    <li>• İlgi alanları</li>
                    <li>• Kampanya takibi</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Kullandığımız Çerezler</h2>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-300 rounded-lg overflow-hidden">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="border border-gray-300 p-3 text-left font-semibold">Çerez Adı</th>
                      <th className="border border-gray-300 p-3 text-left font-semibold">Türü</th>
                      <th className="border border-gray-300 p-3 text-left font-semibold">Süre</th>
                      <th className="border border-gray-300 p-3 text-left font-semibold">Amaç</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="hover:bg-gray-50">
                      <td className="border border-gray-300 p-3 font-mono text-sm">session_id</td>
                      <td className="border border-gray-300 p-3">
                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Zorunlu</span>
                      </td>
                      <td className="border border-gray-300 p-3">Oturum</td>
                      <td className="border border-gray-300 p-3">Kullanıcı oturumu yönetimi</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <td className="border border-gray-300 p-3 font-mono text-sm">language</td>
                      <td className="border border-gray-300 p-3">
                        <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs">Fonksiyonel</span>
                      </td>
                      <td className="border border-gray-300 p-3">1 yıl</td>
                      <td className="border border-gray-300 p-3">Dil tercihi hatırlama</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <td className="border border-gray-300 p-3 font-mono text-sm">_ga</td>
                      <td className="border border-gray-300 p-3">
                        <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">Analitik</span>
                      </td>
                      <td className="border border-gray-300 p-3">2 yıl</td>
                      <td className="border border-gray-300 p-3">Google Analytics</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <td className="border border-gray-300 p-3 font-mono text-sm">cookie_consent</td>
                      <td className="border border-gray-300 p-3">
                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Zorunlu</span>
                      </td>
                      <td className="border border-gray-300 p-3">1 yıl</td>
                      <td className="border border-gray-300 p-3">Çerez onayı hatırlama</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Çerez Kontrolü</h2>
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-800 mb-3">Çerezleri Nasıl Kontrol Edersiniz?</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium text-blue-700 mb-2">Tarayıcı Ayarları:</h4>
                    <ul className="text-sm text-blue-600 space-y-1">
                      <li>• Chrome: Ayarlar → Gizlilik → Çerezler</li>
                      <li>• Firefox: Ayarlar → Gizlilik → Çerezler</li>
                      <li>• Safari: Tercihler → Gizlilik</li>
                      <li>• Edge: Ayarlar → Çerezler</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium text-blue-700 mb-2">Seçenekleriniz:</h4>
                    <ul className="text-sm text-blue-600 space-y-1">
                      <li>• Tüm çerezleri kabul et</li>
                      <li>• Sadece zorunlu çerezler</li>
                      <li>• Çerezleri reddet</li>
                      <li>• Her seferinde sor</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Üçüncü Taraf Çerezleri</h2>
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold mb-2">Google Analytics</h3>
                  <p className="text-sm text-gray-700 mb-2">
                    Site trafiğini ve kullanıcı davranışlarını analiz etmek için kullanılır.
                  </p>
                  <a 
                    href="https://policies.google.com/privacy" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-700 text-sm underline"
                  >
                    Google Gizlilik Politikası →
                  </a>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold mb-2">WhatsApp Widget</h3>
                  <p className="text-sm text-gray-700 mb-2">
                    WhatsApp iletişim özelliği için kullanılır.
                  </p>
                  <a 
                    href="https://www.whatsapp.com/legal/privacy-policy" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-green-600 hover:text-green-700 text-sm underline"
                  >
                    WhatsApp Gizlilik Politikası →
                  </a>
                </div>
              </div>
            </section>

            <section className="mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">İletişim</h2>
              <div className="bg-orange-50 border-l-4 border-orange-400 p-4">
                <p className="text-orange-800">
                  Çerez politikamız hakkında sorularınız varsa bizimle iletişime geçebilirsiniz:
                  <br />
                  <strong>Telefon:</strong> 0545 582 34 41
                  <br />
                </p>
              </div>
            </section>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-4 border-t">
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-600">
              Çerez ayarlarınızı istediğiniz zaman değiştirebilirsiniz.
            </p>
            <button
              onClick={onClose}
              className="bg-orange-600 text-white px-6 py-2 rounded-lg hover:bg-orange-700 transition-colors"
            >
              Anladım
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}