import React from "react";
import { getCheckoutUrl } from "../checkout";
import { ShoppingCart } from "lucide-react";

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-30 bg-[#fcf7e9]/95 backdrop-blur-md border-b border-[#e5d6af]" id="main-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          
          {/* Logo and Brand Name */}
          <a href="#hero" className="flex items-center gap-2 group">
            <img src="/saude-sem-segredos.svg" alt="" width="42" height="42" className="shrink-0" />
            <div className="flex flex-col">
              <span className="font-display font-black text-base md:text-lg text-brand-dark tracking-tight leading-tight">
                Alimentação <span className="text-brand-primary">Inteligente</span>
              </span>
              <span className="text-[10px] text-brand-medium font-mono font-bold tracking-[0.12em] uppercase leading-tight mt-0.5">
                Saúde Sem Segredos
              </span>
            </div>
          </a>

          {/* Navigation Links for Desktop */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
            <a href="#beneficios" className="hover:text-brand-primary transition-colors py-2 relative group uppercase tracking-wider text-[11px] font-black">
              Benefícios
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#conteudo" className="hover:text-brand-primary transition-colors py-2 relative group uppercase tracking-wider text-[11px] font-black">
              Conteúdo
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#habitos" className="hover:text-brand-primary transition-colors py-2 relative group uppercase tracking-wider text-[11px] font-black">
              Dicas Práticas
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
          </nav>

          {/* Action Button */}
          <div className="flex items-center gap-4">
            <a
              href={getCheckoutUrl("cabecalho")}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 bg-brand-primary hover:bg-brand-medium text-white text-xs md:text-sm font-black rounded-xl transition-all shadow-md hover:shadow-brand-primary/20 active:scale-95 flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider text-center"
              id="header-buy-button"
            >
              <ShoppingCart className="w-4 h-4 text-brand-cream" />
              <span className="flex items-center gap-2 flex-wrap justify-center">
                <span>Comprar e-book</span>
              </span>
            </a>
          </div>

        </div>
      </div>
    </header>
  );
};
