import { Shield, Eye, Lock, FileText, Phone, Mail, ArrowLeft } from 'lucide-react';

interface PrivacyPolicyProps {
  onClose: () => void;
}

export default function PrivacyPolicy({ onClose }: PrivacyPolicyProps) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield size={28} />
              <h1 className="text-2xl font-bold">Gizlilik Politikası</h1>
            </div>
            <button
              onClick={onClose}
              className="bg-white/20 hover:bg-white/30 p-2 rounded-full transition-all duration-300"
            >
              <ArrowLeft size={20} />
            </button>
          </div>
          <p className="text-blue-100 mt-2">Son güncelleme: 1 Ocak 2024</p>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          <div className="prose max-w-none">
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg mb-6">
              <p className="text-blue-800 font-medium">
                Mercan Gebze Teknik Servisi olarak kişisel verilerinizin güvenliği bizim için önceliktir. 
                Bu politika, verilerinizi nasıl topladığımızı, kullandığımızı ve koruduğumuzu açıklar.
              </p>
            </div>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Eye className="text-blue-600" size={20} />
                Toplanan Bilgiler
              </h2>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold mb-2">Kişisel Bilgiler:</h3>
                <ul className="list-disc list-inside space-y-1 text-gray-700">
                  <li>Ad, soyad ve iletişim bilgileri</li>
                  <li>Telefon numarası ve e-posta adresi</li>
                  <li>Adres bilgileri (kargo için)</li>
                  <li>Cihaz bilgileri ve arıza detayları</li>
                </ul>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <FileText className="text-blue-600" size={20} />
                Bilgilerin Kullanımı
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-green-800 mb-2">Hizmet Sunumu</h3>
                  <ul className="text-sm text-green-700 space-y-1">
                    <li>• Tamir hizmeti sağlama</li>
                    <li>• Müşteri desteği</li>
                    <li>• Kargo organizasyonu</li>
                    <li>• Garanti takibi</li>
                  </ul>
                </div>
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-yellow-800 mb-2">İletişim</h3>
                  <ul className="text-sm text-yellow-700 space-y-1">
                    <li>• Servis güncellemeleri</li>
                    <li>• Randevu hatırlatmaları</li>
                    <li>• Memnuniyet anketleri</li>
                    <li>• Özel kampanyalar</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Lock className="text-blue-600" size={20} />
                Veri Güvenliği
              </h2>
              <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
                <h3 className="font-semibold text-red-800 mb-2">Güvenlik Önlemleri:</h3>
                <ul className="text-red-700 space-y-2">
                  <li>• SSL şifreleme ile veri aktarımı</li>
                  <li>• Güvenli sunucularda veri saklama</li>
                  <li>• Yetkisiz erişime karşı koruma</li>
                  <li>• Düzenli güvenlik güncellemeleri</li>
                  <li>• Personel eğitimleri</li>
                </ul>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Üçüncü Taraflarla Paylaşım</h2>
              <div className="bg-gray-100 p-4 rounded-lg">
                <p className="text-gray-700 mb-3">
                  Kişisel verilerinizi aşağıdaki durumlar dışında üçüncü taraflarla paylaşmayız:
                </p>
                <ul className="list-disc list-inside space-y-1 text-gray-700">
                  <li>Yasal zorunluluklar</li>
                  <li>Kargo firmaları (sadece teslimat için)</li>
                  <li>Ödeme işlemcileri (güvenli ödeme için)</li>
                  <li>Açık rızanızla</li>
                </ul>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Haklarınız</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-blue-800 mb-2">KVKK Hakları</h3>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Bilgi talep etme</li>
                    <li>• Düzeltme isteme</li>
                    <li>• Silme talep etme</li>
                    <li>• İtiraz etme</li>
                  </ul>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-purple-800 mb-2">İletişim</h3>
                  <div className="text-sm text-purple-700 space-y-1">
                    <div className="flex items-center gap-2">
                      <Phone size={14} />
                      <span>0545 582 34 41</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Değişiklikler</h2>
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
                <p className="text-yellow-800">
                  Bu gizlilik politikası gerektiğinde güncellenebilir. Önemli değişiklikler 
                  size bildirilecektir. Politikayı düzenli olarak kontrol etmenizi öneririz.
                </p>
              </div>
            </section>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-4 border-t">
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-600">
              Bu politika Türkiye Cumhuriyeti yasalarına uygun olarak hazırlanmıştır.
            </p>
            <button
              onClick={onClose}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Anladım
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}