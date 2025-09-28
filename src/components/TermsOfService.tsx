import { FileText, Scale, AlertTriangle, CheckCircle, ArrowLeft, Phone, Mail } from 'lucide-react';

interface TermsOfServiceProps {
  onClose: () => void;
}

export default function TermsOfService({ onClose }: TermsOfServiceProps) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-green-700 text-white p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Scale size={28} />
              <h1 className="text-2xl font-bold">Kullanım Şartları</h1>
            </div>
            <button
              onClick={onClose}
              className="bg-white/20 hover:bg-white/30 p-2 rounded-full transition-all duration-300"
            >
              <ArrowLeft size={20} />
            </button>
          </div>
          <p className="text-green-100 mt-2">Son güncelleme: 1 Ocak 2024</p>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          <div className="prose max-w-none">
            <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-r-lg mb-6">
              <p className="text-green-800 font-medium">
                Mercan Gebze Teknik Servisi hizmetlerini kullanarak aşağıdaki şartları kabul etmiş sayılırsınız. 
                Lütfen bu şartları dikkatlice okuyunuz.
              </p>
            </div>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <FileText className="text-green-600" size={20} />
                Hizmet Kapsamı
              </h2>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold mb-2">Sunduğumuz Hizmetler:</h3>
                <ul className="list-disc list-inside space-y-1 text-gray-700">
                  <li>Küçük ev aletleri tamiri ve bakımı</li>
                  <li>Ücretsiz keşif ve analiz hizmeti</li>
                  <li>Orijinal yedek parça temini</li>
                  <li>Kargo ile alım-teslim hizmeti</li>
                  <li>6 ay garanti süresi</li>
                </ul>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <CheckCircle className="text-green-600" size={20} />
                Müşteri Yükümlülükleri
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-blue-800 mb-2">Cihaz Teslimi</h3>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Cihazı temiz teslim etmek</li>
                    <li>• Aksesuarları eksiksiz vermek</li>
                    <li>• Arıza detaylarını belirtmek</li>
                    <li>• İletişim bilgilerini doğru vermek</li>
                  </ul>
                </div>
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-yellow-800 mb-2">Ödeme</h3>
                  <ul className="text-sm text-yellow-700 space-y-1">
                    <li>• Keşif ücretsizdir</li>
                    <li>• Tamir onayı sonrası ödeme</li>
                    <li>• Nakit veya kart ile ödeme</li>
                    <li>• Fatura talep edilebilir</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <AlertTriangle className="text-orange-600" size={20} />
                Garanti Şartları
              </h2>
              <div className="bg-orange-50 border border-orange-200 p-4 rounded-lg">
                <h3 className="font-semibold text-orange-800 mb-2">6 Ay Garanti Kapsamı:</h3>
                <div className="grid md:grid-cols-2 gap-4 mt-3">
                  <div>
                    <h4 className="font-medium text-green-700 mb-2">✅ Garanti Dahil:</h4>
                    <ul className="text-sm text-green-600 space-y-1">
                      <li>• Yapılan tamirin bozulması</li>
                      <li>• Değiştirilen parçaların arızası</li>
                      <li>• İşçilik hatalarından kaynaklanan sorunlar</li>
                      <li>• Aynı arızanın tekrarlaması</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium text-red-700 mb-2">❌ Garanti Dışı:</h4>
                    <ul className="text-sm text-red-600 space-y-1">
                      <li>• Yanlış kullanımdan kaynaklanan arızalar</li>
                      <li>• Dış etkenlerden kaynaklanan hasarlar</li>
                      <li>• Başka tamircide müdahale edilmesi</li>
                      <li>• Normal aşınma ve yıpranma</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Sorumluluk Sınırları</h2>
              <div className="bg-red-50 p-4 rounded-lg">
                <h3 className="font-semibold text-red-800 mb-2">Önemli Notlar:</h3>
                <ul className="text-red-700 space-y-2">
                  <li>• Cihazınızın değeri tamir ücretini aşıyorsa, bu durum size bildirilir</li>
                  <li>• Tamir edilemeyen cihazlar için sadece keşif ücreti alınmaz</li>
                  <li>• Kargo sırasında oluşabilecek hasarlar kargo firması sorumluluğundadır</li>
                  <li>• Veri kaybı durumunda sorumluluk kabul edilmez</li>
                  <li>• Force majeure durumlarında gecikme sorumluluğu kabul edilmez</li>
                </ul>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">İptal ve İade</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-green-800 mb-2">İptal Hakları</h3>
                  <ul className="text-sm text-green-700 space-y-1">
                    <li>• Keşif sonrası tamir iptal edilebilir</li>
                    <li>• İptal durumunda ücret alınmaz</li>
                    <li>• Cihaz ücretsiz iade edilir</li>
                  </ul>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-blue-800 mb-2">İade Şartları</h3>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Tamir sonrası 7 gün içinde</li>
                    <li>• Cihazda müdahale edilmemesi</li>
                    <li>• Garanti belgesi ile birlikte</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">İletişim ve Şikayetler</h2>
              <div className="bg-purple-50 p-4 rounded-lg">
                <p className="text-purple-800 mb-3">
                  Herhangi bir sorun veya şikayetiniz için bizimle iletişime geçebilirsiniz:
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-2 text-purple-700">
                    <Phone size={16} />
                    <span>0545 582 34 41</span>
                  </div>
                </div>
              </div>
            </section>

            <section className="mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Değişiklikler</h2>
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
                <p className="text-yellow-800">
                  Bu kullanım şartları gerektiğinde güncellenebilir. Değişiklikler web sitemizde 
                  yayınlandığı tarihten itibaren geçerli olur. Hizmeti kullanmaya devam etmeniz 
                  değişiklikleri kabul ettiğiniz anlamına gelir.
                </p>
              </div>
            </section>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-4 border-t">
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-600">
              Bu şartlar Türkiye Cumhuriyeti yasalarına tabidir.
            </p>
            <button
              onClick={onClose}
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              Kabul Ediyorum
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}