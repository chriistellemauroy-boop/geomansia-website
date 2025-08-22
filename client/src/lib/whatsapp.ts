export function openWhatsApp() {
  const phoneNumber = "33757755609"; // Remove + and spaces for WhatsApp API
  const message = encodeURIComponent("Bonjour, je souhaite une consultation spirituelle. Pouvez-vous me donner plus d'informations ?");
  
  // Detect device type
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  
  let whatsappUrl;
  if (isMobile) {
    // Mobile devices - use WhatsApp app
    whatsappUrl = `whatsapp://send?phone=${phoneNumber}&text=${message}`;
  } else {
    // Desktop - use WhatsApp Web
    whatsappUrl = `https://web.whatsapp.com/send?phone=${phoneNumber}&text=${message}`;
  }
  
  // Open WhatsApp and fallback to web version if app not available
  const newWindow = window.open(whatsappUrl, '_blank');
  
  // Fallback for mobile if WhatsApp app is not installed
  if (isMobile) {
    setTimeout(() => {
      if (newWindow && newWindow.closed) {
        window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
      }
    }, 2000);
  }
}
