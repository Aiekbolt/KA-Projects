import { MessageCircle, Zap } from 'lucide-react';

export default function WhatsAppButton() {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Pulsing Background Rings */}
      <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-20"></div>
      <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-30" style={{animationDelay: '0.5s'}}></div>
      
      <a
        href="https://wa.me/905455823441?text=Merhaba, ev aletim için tamir hizmeti almak istiyorum."
        target="_blank"
        rel="noopener noreferrer"
        className="relative bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white p-5 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 group flex items-center justify-center animate-pulse-glow"
        aria-label="WhatsApp'tan mesaj gönder"
      >
        <MessageCircle size={32} className="group-hover:scale-110 transition-transform duration-300" />
        
        {/* Lightning Effect */}
        <Zap className="absolute -top-1 -right-1 text-yellow-400 animate-pulse" size={16} />
        
        {/* Tooltip */}
        <div className="absolute bottom-full right-0 mb-4 hidden group-hover:block animate-fade-in-up">
          <div className="bg-gray-900 text-white text-sm px-4 py-3 rounded-xl whitespace-nowrap shadow-2xl">
            <div className="flex items-center gap-2">
              <MessageCircle size={16} />
              WhatsApp'tan yazın
            </div>
            <div className="absolute top-full right-6 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-gray-900"></div>
          </div>
        </div>
        
        {/* Glowing Effect */}
        <div className="absolute inset-0 bg-white/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </a>
    </div>
  );
}