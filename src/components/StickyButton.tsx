import React, { useState, useEffect } from "react";
import { getCheckoutUrl } from "../checkout";
import { ShoppingCart } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const StickyButton: React.FC = () => {

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show when user scrolls past 300px
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="fixed bottom-0 inset-x-0 bg-white/90 backdrop-blur-md border-t border-gray-150 py-2.5 px-4 shadow-2xl z-40 md:hidden flex items-center justify-between gap-4"
          id="mobile-sticky-bar"
        >
          {/* Left: Product & Price mini-badge */}
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <span className="text-[10px] uppercase tracking-wider font-extrabold text-brand-primary">E-book</span>
            </div>
            
            <div className="flex flex-col mt-0.5">
              <span className="text-[9px] text-gray-500 leading-none">50% de desconto</span>
              <del className="text-[10px] text-gray-600 mt-0.5">R$ 45,80</del>
              <div className="flex items-baseline gap-0.5 leading-none mt-0.5">
                <span className="text-[10px] font-bold text-gray-500">R$</span>
                <span className="text-xl font-display font-black text-brand-dark tracking-tight">22,90</span>
              </div>
            </div>
          </div>

          {/* Right: Checkout */}
          <a
            href={getCheckoutUrl("rodape_celular")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-brand-primary active:bg-brand-medium text-white px-5 py-3 rounded-xl text-xs font-black tracking-tight transition-all flex items-center justify-center gap-1.5 shadow-md shadow-brand-primary/20 cursor-pointer text-center"
            id="sticky-mobile-buy-button"
          >
            <ShoppingCart className="w-3.5 h-3.5 text-brand-cream" />
            <span>Comprar e-book</span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
