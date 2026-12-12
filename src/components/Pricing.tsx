import React from "react";
import { ArrowRight, BookOpen, ShieldCheck } from "lucide-react";
import { getCheckoutUrl } from "../checkout";

export const Pricing: React.FC = () => (
  <section className="py-16 md:py-24 bg-gradient-to-b from-white via-brand-cream/40 to-white" id="comprar">
    <div className="mx-auto max-w-3xl px-4 sm:px-6">
      <div className="rounded-[2.5rem] bg-brand-dark p-7 sm:p-12 text-white shadow-xl">
        <BookOpen aria-hidden="true" className="mb-5 h-9 w-9 text-brand-accent" />
        <h2 className="font-display text-3xl font-black tracking-tight sm:text-5xl">Alimentação Inteligente</h2>
        <p className="mt-4 text-emerald-100">PDF de 114 páginas com 30 receitas, 20 exercícios e um plano de 30 dias.</p>
        <div className="my-7 border-y border-white/15 py-5">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-200">Preço-base • pagamento único</p>
          <p className="mt-2 font-display text-4xl font-black">R$ 22,90</p>
          <p className="mt-2 text-sm text-emerald-100">Confira a taxa, o desconto no Pix e o total na Cakto antes de pagar.</p>
        </div>
        <a href={getCheckoutUrl("oferta")} id="pricing-main-buy-button" className="flex items-center justify-center gap-3 rounded-2xl bg-brand-accent px-5 py-4 text-center font-black text-brand-dark hover:bg-yellow-400">
          Comprar o e-book na Cakto <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
        </a>
        <p className="mt-4 flex items-center gap-2 text-sm text-emerald-100">
          <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          Acesso após aprovação do pagamento. Garantia de 7 dias.
        </p>
      </div>
    </div>
  </section>
);
