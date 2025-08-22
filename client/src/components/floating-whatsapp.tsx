import { openWhatsApp } from "@/lib/whatsapp";

export default function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button 
        onClick={openWhatsApp}
        className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 animate-float"
        data-testid="button-floating-whatsapp"
      >
        <i className="fab fa-whatsapp text-2xl"></i>
      </button>
    </div>
  );
}
