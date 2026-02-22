import { MessageSquare } from "lucide-react";

const WhatsAppButton = () => (
  <a
    href="https://wa.me/914742581111"
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full whatsapp-bg flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
    aria-label="Chat on WhatsApp"
  >
    <MessageSquare className="w-6 h-6 text-primary-foreground" />
  </a>
);

export default WhatsAppButton;
