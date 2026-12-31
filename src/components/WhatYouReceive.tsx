import React from "react";
import { 
  BookOpen, 
  CalendarRange, 
  Utensils, 
  Dumbbell, 
  Moon, 
  ShoppingCart, 
  Brain, 
  Zap, 
  Lightbulb, 
  Infinity as InfinityIcon, 
  RefreshCw, 
  Gift, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight,
  CheckCircle
} from "lucide-react";
import { motion } from "motion/react";
import { getCheckoutUrl } from "../checkout";

export const WhatYouReceive: React.FC = () => {

  const items = [
    {
      id: "ebook",
      icon: <BookOpen className="w-6 h-6 text-brand-primary" />,
      tag: "Guia Principal",
       title: "PDF de 114 páginas",
       desc: "Edição ampliada de dezembro de 2026, pronta para ler no celular, tablet ou computador.",
      emoji: "📖",
      bgColor: "bg-emerald-50",
      borderColor: "border-brand-primary/10"
    },
    {
      id: "plan",
      icon: <CalendarRange className="w-6 h-6 text-brand-primary" />,
      tag: "Constância",
      title: "Plano Completo de 30 Dias",
      desc: "Um passo a passo diário para ajudar você a criar hábitos saudáveis, melhorar sua rotina e manter a consistência sem complicação.",
      emoji: "📅",
      bgColor: "bg-teal-50",
      borderColor: "border-teal-500/10"
    },
    {
      id: "recipes", icon: <Utensils className="w-6 h-6 text-brand-primary" />, tag: "Receitas",
      title: "30 receitas", desc: "Ideias para variar refeições com ingredientes do dia a dia.",
      emoji: "🥗", bgColor: "bg-green-50", borderColor: "border-green-500/10"
    },
    {
      id: "workouts", icon: <Dumbbell className="w-6 h-6 text-amber-600" />, tag: "Movimento",
      title: "20 exercícios", desc: "Sugestões educativas para consultar no seu ritmo.",
      emoji: "🏃", bgColor: "bg-amber-50", borderColor: "border-amber-500/10"
    }
  ];

  return (
    <section className="relative py-24 md:py-32 bg-[repeating-linear-gradient(-45deg,#0c694603,#0c694603_15px,transparent_15px,transparent_30px)] bg-[#f6fbf8] overflow-hidden text-left" id="o-que-recebe">
      {/* Decorative premium glowing backgrounds */}
      <div className="absolute top-10 right-0 w-[450px] h-[450px] bg-brand-primary/6 rounded-full blur-[130px] pointer-events-none"></div>
      <div className="absolute bottom-10 left-0 w-[350px] h-[350px] bg-brand-accent/5 rounded-full blur-[110px] pointer-events-none"></div>
      
      {/* Postal box decorative border lines */}
      <div className="absolute inset-x-0 top-0 h-4 bg-gradient-to-r from-red-500/10 via-brand-primary/10 to-red-500/10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <span className="text-xs uppercase font-extrabold tracking-widest text-brand-primary bg-brand-tint px-4 py-1.5 rounded-full select-none border border-brand-primary/10 inline-flex items-center gap-1.5 shadow-2xs">
            <Gift className="w-3.5 h-3.5 text-brand-accent fill-brand-accent" />
            <span>Entrega digital</span>
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-brand-dark tracking-tight mt-4">
            O que você recebe após a aprovação do pagamento
          </h2>
          <p className="text-sm md:text-base text-gray-500 mt-4 font-sans max-w-xl mx-auto leading-relaxed">
            O PDF é liberado após a aprovação do pagamento.
          </p>
        </div>

        {/* Deliverology Bento-Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className={`group bg-white rounded-[2rem] p-6 sm:p-8 border-[1.5px] ${item.borderColor} hover:border-brand-primary/25 shadow-xs hover:shadow-[0_24px_50px_rgba(16,126,84,0.08)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between`}
              id={`receive-item-${item.id}`}
            >
              <div className="space-y-5">
                {/* Header line: custom rounded bubble icon & category tag */}
                <div className="flex items-center justify-between">
                  <div className={`w-12 h-12 ${item.bgColor} rounded-2xl flex items-center justify-center transition-transform group-hover:scale-105 duration-300`}>
                    {item.icon}
                  </div>
                  <span className="text-[10px] uppercase font-black tracking-wider text-gray-400 bg-gray-50 px-3 py-1 rounded-full">
                    {item.tag}
                  </span>
                </div>

                {/* Title and Descriptions */}
                <div className="space-y-2">
                  <h3 className="font-display font-extrabold text-base sm:text-lg text-brand-dark tracking-tight leading-snug group-hover:text-brand-primary transition-colors">
                    <span className="mr-1.5">{item.emoji}</span> {item.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-gray-500 leading-relaxed font-medium">
                    {item.desc}
                  </p>
                </div>
              </div>

              {/* Bottom Bullet Point Check */}
              <div className="mt-6 pt-4 border-t border-gray-50 flex items-center gap-2 text-[11px] font-bold text-brand-primary/80 group-hover:text-brand-primary transition-colors">
                <CheckCircle className="w-3.5 h-3.5" />
                <span>Pronto para baixar</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interactive Bottom Trust & Call-To-Action Block */}
        <div className="mt-16 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-r from-brand-dark via-brand-medium to-[#082216] text-white rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden shadow-[0_24px_60px_rgba(6,30,20,0.25)] border border-white/5"
            id="receive-cta-card"
          >
            {/* Ambient luxury light beams */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary opacity-30 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-brand-accent opacity-15 rounded-full blur-2xl pointer-events-none"></div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              
              {/* Text column */}
              <div className="lg:col-span-7 space-y-4 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-brand-primary/40 border border-brand-primary/25 rounded-full text-brand-accent text-[11px] font-black uppercase tracking-wider select-none leading-none">
                  <ShieldCheck className="w-3.5 h-3.5" />
                   <span>Pagamento na Cakto</span>
                </div>
                
                <h3 className="font-display font-black text-2xl sm:text-3.5xl text-white tracking-tight leading-none">
                   <span className="block text-sm font-medium text-emerald-100 mb-2">Preço normal: <del>R$ 45,80</del> • 50% de desconto</span>
                   <span className="text-brand-accent text-3xl sm:text-4xl">R$ 22,90</span>
                </h3>
                
                <p className="text-xs sm:text-sm text-emerald-150/90 leading-relaxed font-medium">
                   A Cakto mostra a taxa, o desconto no Pix e o valor final antes de pagar.
                </p>

                {/* Warranty Notice Ribbon */}
                <div className="pt-2 flex flex-wrap justify-center lg:justify-start items-center gap-3 text-[11px] text-emerald-100/85">
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-accent"></span>
                    <strong>🔒 Garantia Incondicional de 7 Dias:</strong> Experimente com total tranquilidade.
                  </span>
                </div>
              </div>

              {/* Interactive Big Button Column */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center space-y-4">
                 <a
                   href={getCheckoutUrl("conteudo")}
                   className="w-full bg-brand-accent hover:bg-yellow-400 text-brand-dark py-4 sm:py-5 px-6 rounded-2xl text-xs sm:text-sm font-black transition-all shadow-lg flex items-center justify-center gap-2 text-center uppercase"
                   id="receive-block-buy-button"
                 >
                   Comprar o e-book na Cakto <ArrowRight className="w-4.5 h-4.5" />
                 </a>
                <span className="text-[10px] text-emerald-200/70 uppercase tracking-widest font-black select-none">
                   PDF após aprovação do pagamento
                </span>
              </div>

            </div>
          </motion.div>
        </div>

      </div>

      {/* Dynamic separator dividing WhatYouReceive from Story */}
      <div className="absolute bottom-0 inset-x-0 flex items-center justify-center translate-y-1/2 pointer-events-none z-10">
        <div className="w-full border-t border-dashed border-emerald-500/10 relative">
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-4 py-1.5 rounded-full border border-emerald-500/15 flex items-center gap-1.5 text-[#0c6946] text-[10px] font-black uppercase tracking-widest shadow-2xs">
            <span>💚</span>
            <span>Edição ampliada</span>
          </div>
        </div>
      </div>
    </section>
  );
};
