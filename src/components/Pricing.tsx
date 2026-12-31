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
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-200">Preço promocional • pagamento único</p>
          <p className="mt-2 text-sm text-emerald-100">Preço normal: <del>R$ 45,80</del> <span className="ml-2 font-bold text-brand-accent">50% de desconto</span></p>
          <p className="mt-2 font-display text-4xl font-black">R$ 22,90</p>
          <p className="mt-2 text-sm text-emerald-100">Confira o total, as taxas e os descontos disponíveis na Cakto antes de pagar.</p>
        </div>
        <a href={getCheckoutUrl("oferta")} id="pricing-main-buy-button" className="flex items-center justify-center gap-3 rounded-2xl bg-brand-accent px-5 py-4 text-center font-black text-brand-dark hover:bg-yellow-400">
          Comprar o e-book na Cakto <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
        </a>
        <p className="mt-4 flex items-center gap-2 text-sm text-emerald-100">
          <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          Acesso após aprovação do pagamento. Garantia de 7 dias.
        </p>
      </div>
      <section aria-labelledby="beneficios-compra-titulo" className="mt-7 rounded-3xl border border-brand-primary/15 bg-white p-6 text-brand-dark sm:p-8">
        <h3 id="beneficios-compra-titulo" className="font-display text-xl font-extrabold sm:text-2xl">O que está incluído na compra?</h3>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed">
          <li><strong>Pagamento único, sem renovação.</strong> Depois de baixar o PDF, ele fica com você para guardar e reler.</li>
          <li><strong>Atualizações sem nova cobrança.</strong> Inclui futuras edições, revisões do plano de 30 dias e receitas mensais. Quando publicadas, ficam na área de membros da Cakto.</li>
          <li><strong>Grupo privado de compradores.</strong> É separado do grupo gratuito e está em preparação. Quando o acesso estiver disponível, o convite será privado, opcional e só para quem tem compra aprovada.</li>
        </ul>
      </section>
      <aside id="recuperar-acesso" aria-labelledby="recuperar-acesso-titulo" className="mt-7 scroll-mt-24 rounded-3xl border border-brand-primary/15 bg-white p-6 text-brand-dark sm:p-8">
        <h3 id="recuperar-acesso-titulo" className="font-display text-xl font-extrabold sm:text-2xl">Já comprou e não achou o acesso?</h3>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-brand-dark">
          <li>Confira se o pagamento foi aprovado. Se estiver pendente, aguarde a confirmação. Se o valor já saiu da sua conta, não pague de novo antes de pedir ajuda.</li>
          <li>Na caixa do e-mail usado na compra, procure por “Pagamento Confirmado” ou “Cakto”. Confira também o spam e a aba Promoções. Siga o link de acesso indicado na mensagem.</li>
          <li>Se ainda não conseguiu entrar, fale no WhatsApp. Tenha à mão o nome e o e-mail usados no checkout para localizarmos a compra. O comprovante é opcional.</li>
        </ol>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
          <a href="https://aluno.cakto.com.br/" className="inline-flex min-h-11 items-center font-bold text-brand-primary underline underline-offset-4">Entrar na área de membros</a>
          <a href="https://wa.me/5598989190240?text=Oi!%20J%C3%A1%20comprei%20o%20Alimenta%C3%A7%C3%A3o%20Inteligente%20e%20preciso%20de%20ajuda%20para%20acessar." className="inline-flex min-h-11 items-center font-bold text-brand-primary underline underline-offset-4">Pedir ajuda no WhatsApp</a>
        </div>
        <a href="https://ajuda.cakto.com.br/pt-br/articles/49-como-acessar-o-produto-que-comprei" className="mt-3 inline-flex min-h-11 items-center font-bold text-brand-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary">Como acessar minha compra na Cakto</a>
        <p className="text-xs leading-relaxed text-brand-dark/80">Nunca compartilhe senhas, códigos de verificação ou dados do cartão.</p>
      </aside>
    </div>
  </section>
);
