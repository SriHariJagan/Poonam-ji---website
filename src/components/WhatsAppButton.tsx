import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

const WhatsAppButton = () => (
  <motion.a
    href="https://wa.me/919949732081"
    target="_blank"
    rel="noreferrer"
    aria-label="Chat on WhatsApp"
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: 1, type: "spring" }}
    whileHover={{ scale: 1.1 }}
    className="fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-[hsl(142_70%_40%)] text-white shadow-elegant hover:shadow-gold transition-shadow"
  >
    <MessageCircle className="h-6 w-6" />
    <span className="absolute inset-0 rounded-full animate-ping bg-[hsl(142_70%_40%)] opacity-30" />
  </motion.a>
);

export default WhatsAppButton;
