import { MessageCircle } from "lucide-react";

const FloatingWhatsApp = () => {
  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      "Hi! I need laptop repair service. Please help me."
    );
    window.open(`https://wa.me/919876543210?text=${message}`, "_blank");
  };

  return (
    <button
      onClick={handleWhatsApp}
      className="fixed bottom-6 right-6 z-50 group"
      aria-label="Chat on WhatsApp"
    >
      {/* Pulse animation ring */}
      <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-30"></span>
      
      {/* Button */}
      <div className="relative flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white pl-5 pr-6 py-3 rounded-full shadow-lg shadow-green-500/30 transition-all duration-300 group-hover:scale-105">
        <MessageCircle className="w-6 h-6" fill="white" />
        <span className="font-semibold hidden sm:inline">Chat Now</span>
        
        {/* Online indicator */}
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-300 rounded-full border-2 border-white">
          <span className="absolute inset-0 rounded-full bg-green-400 animate-pulse"></span>
        </span>
      </div>

      {/* Tooltip */}
      <div className="absolute bottom-full right-0 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        <div className="bg-slate-900 text-white text-sm px-4 py-2 rounded-lg whitespace-nowrap shadow-lg">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            We're online! Get instant help
          </div>
          <div className="absolute bottom-0 right-6 transform translate-y-1/2 rotate-45 w-2 h-2 bg-slate-900"></div>
        </div>
      </div>
    </button>
  );
};

export default FloatingWhatsApp;
