import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { whatsappLink } from '../data/content';

export default function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.a
      href={whatsappLink()}
      target="_blank"
      rel="noreferrer"
      aria-label="Escríbenos por WhatsApp — FullEnergy"
      initial={false}
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 24, pointerEvents: visible ? 'auto' : 'none' }}
      transition={{ duration: 0.35 }}
      className="group fixed bottom-5 right-5 z-[80] flex items-center gap-2 sm:bottom-6 sm:right-6"
    >
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap bg-volt font-condensed text-xs font-bold uppercase tracking-widest text-void transition-all duration-300 group-hover:max-w-[180px] group-hover:px-4 group-hover:py-2 sm:block">
        Escríbenos
      </span>
      <span className="relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_8px_30px_rgba(37,211,102,0.45)] transition-transform duration-300 group-hover:scale-110">
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30" aria-hidden />
        <MessageCircle className="relative h-7 w-7 fill-white" aria-hidden />
      </span>
    </motion.a>
  );
}
