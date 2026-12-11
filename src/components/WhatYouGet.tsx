import React from 'react';
import { FileText, Calculator, Check } from 'lucide-react';

export const WhatYouGet: React.FC = () => {
  return (
    <section id="o-que-voce-vai-receber" className="scroll-mt-6 py-2">
      {/* Título da Seção */}
      <div className="text-center mb-6">
        <h2 className="text-2xl sm:text-3xl font-black text-neutral-950 uppercase tracking-tight">
          O que você vai receber
        </h2>
      </div>

      {/* =========================================
          PRODUTO PRINCIPAL (ITEM 01 E ITEM 02)
      ========================================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 mb-8">
        {/* ITEM 01: TABELA DE PREÇOS */}
        <div className="bg-white rounded-2xl border-2 border-neutral-200/90 shadow-sm flex flex-col justify-between overflow-hidden">
          <div className="p-5 sm:p-6 pb-4">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 text-amber-900 border border-amber-200 text-xs font-black tracking-wider uppercase">
                <FileText className="w-3.5 h-3.5 text-amber-600" />
                Item 01 · Tabela 2026
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-black text-neutral-950 tracking-tight leading-tight mb-2">
              Tabela de Preços de Mão de Obra 2026
            </h3>

            <p className="text-sm sm:text-base font-bold text-amber-800 mb-3">
              Saiba quanto cobrar pelos seus serviços.
            </p>

            <p className="text-sm text-neutral-600 leading-relaxed">
              Tabela organizada com preços de referência para vários serviços de construção e reforma, ajudando você a parar de cobrar no achismo.
            </p>
          </div>

          <div className="px-5 sm:px-6 pb-5 pt-3">
            <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-3 flex items-center gap-2.5">
              <div className="w-5 h-5 rounded-full bg-amber-500 text-neutral-950 flex items-center justify-center shrink-0">
                <Check className="w-3.5 h-3.5 stroke-[3]" />
              </div>
              <p className="text-xs sm:text-sm font-extrabold text-neutral-900 leading-snug">
                Consulte antes de passar seu preço para o cliente.
              </p>
            </div>
          </div>
        </div>

        {/* ITEM 02: PLANILHA DE CÁLCULO */}
        <div className="bg-white rounded-2xl border-2 border-neutral-200/90 shadow-sm flex flex-col justify-between overflow-hidden">
          <div className="p-5 sm:p-6 pb-4">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-900 border border-emerald-200 text-xs font-black tracking-wider uppercase">
                <Calculator className="w-3.5 h-3.5 text-emerald-600" />
                Item 02 · Planilha
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-black text-neutral-950 tracking-tight leading-tight mb-2">
              Planilha de Cálculo
            </h3>

            <p className="text-sm sm:text-base font-bold text-emerald-800 mb-3">
              Faça a conta do seu serviço.
            </p>

            <p className="text-sm text-neutral-600 leading-relaxed">
              Planilha simples para calcular o valor da mão de obra e chegar a um preço mais organizado antes de passar o orçamento.
            </p>
          </div>

          <div className="px-5 sm:px-6 pb-5 pt-3">
            <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-xl p-3 flex items-center gap-2.5">
              <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                <Check className="w-3.5 h-3.5 stroke-[3]" />
              </div>
              <p className="text-xs sm:text-sm font-extrabold text-neutral-900 leading-snug">
                Digite os valores e faça a conta de forma rápida.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================
          SEÇÃO DOS 4 BÔNUS EXCLUSIVOS (ESTÁTICA, LINEAR)
      ========================================= */}
      <div className="pt-4 sm:pt-6">
        {/* Título da Seção Centralizado com Destaque */}
        <div className="text-center mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-500 text-neutral-950 font-black text-sm sm:text-base uppercase rounded-full shadow-xs tracking-wider">
            <span>🎁</span>
            <span>+ 4 BÔNUS EXCLUSIVOS</span>
          </span>
        </div>

        {/* Grid: 2x2 no celular (grid-cols-2), 4 lado a lado no desktop (lg:grid-cols-4) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
          {/* Card 1: Modelo de Orçamento Pronto */}
          <div className="bg-white rounded-2xl border border-neutral-200/90 shadow-xs p-2.5 sm:p-4 flex flex-col justify-between overflow-hidden">
            <div>
              <div className="w-full h-24 min-[360px]:h-28 sm:h-36 rounded-xl mb-2 sm:mb-2.5 bg-neutral-50/80 border border-neutral-100 flex items-center justify-center p-1 sm:p-2 overflow-hidden">
                <img
                  src="/assets/aistudio/01_69dbd73b.png"
                  alt="Bônus 01 - Modelo de Orçamento Pronto"
                  className="max-w-full max-h-full object-contain"
                  loading="lazy"
                />
              </div>
              <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                <span className="text-[9px] min-[360px]:text-[10px] font-black uppercase text-amber-800 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200 inline-block">
                  Bônus 01
                </span>
                <span className="text-[9px] min-[360px]:text-[10px] font-black uppercase text-[#16a34a] bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200 tracking-wide inline-block">
                  GRÁTIS
                </span>
              </div>
              <h4 className="text-xs min-[360px]:text-[13px] sm:text-base font-black text-neutral-950 leading-snug mb-1">
                Modelo de Orçamento Pronto
              </h4>
              <p className="text-[11px] sm:text-[13px] text-neutral-600 font-medium leading-tight sm:leading-relaxed">
                Preencha e passe o orçamento para o cliente com visual profissional.
              </p>
            </div>
          </div>

          {/* Card 2: Checklist Antes do Preço */}
          <div className="bg-white rounded-2xl border border-neutral-200/90 shadow-xs p-2.5 sm:p-4 flex flex-col justify-between overflow-hidden">
            <div>
              <div className="w-full h-24 min-[360px]:h-28 sm:h-36 rounded-xl mb-2 sm:mb-2.5 bg-neutral-50/80 border border-neutral-100 flex items-center justify-center p-1 sm:p-2 overflow-hidden">
                <img
                  src="/assets/aistudio/02_afdd4062.png"
                  alt="Bônus 02 - Checklist Antes do Preço"
                  className="max-w-full max-h-full object-contain"
                  loading="lazy"
                />
              </div>
              <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                <span className="text-[9px] min-[360px]:text-[10px] font-black uppercase text-amber-800 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200 inline-block">
                  Bônus 02
                </span>
                <span className="text-[9px] min-[360px]:text-[10px] font-black uppercase text-[#16a34a] bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200 tracking-wide inline-block">
                  GRÁTIS
                </span>
              </div>
              <h4 className="text-xs min-[360px]:text-[13px] sm:text-base font-black text-neutral-950 leading-snug mb-1">
                Checklist Antes do Preço
              </h4>
              <p className="text-[11px] sm:text-[13px] text-neutral-600 font-medium leading-tight sm:leading-relaxed">
                Confira o que considerar antes de cobrar e evite deixar custos importantes de fora.
              </p>
            </div>
          </div>

          {/* Card 3: Contrato Simples Anti-Calote (Imagem 03 reduzida propositalmente com margens) */}
          <div className="bg-white rounded-2xl border border-neutral-200/90 shadow-xs p-2.5 sm:p-4 flex flex-col justify-between overflow-hidden">
            <div>
              <div className="w-full h-24 min-[360px]:h-28 sm:h-36 rounded-xl mb-2 sm:mb-2.5 bg-neutral-50/80 border border-neutral-100 flex items-center justify-center p-1.5 sm:p-2 overflow-hidden">
                <img
                  src="/assets/aistudio/03_420e8604.png"
                  alt="Bônus 03 - Contrato Simples Anti-Calote"
                  className="max-w-full max-h-full object-contain scale-[0.82] sm:scale-[0.84] origin-center"
                  loading="lazy"
                />
              </div>
              <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                <span className="text-[9px] min-[360px]:text-[10px] font-black uppercase text-amber-800 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200 inline-block">
                  Bônus 03
                </span>
                <span className="text-[9px] min-[360px]:text-[10px] font-black uppercase text-[#16a34a] bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200 tracking-wide inline-block">
                  GRÁTIS
                </span>
              </div>
              <h4 className="text-xs min-[360px]:text-[13px] sm:text-base font-black text-neutral-950 leading-snug mb-1">
                Contrato Simples Anti-Calote
              </h4>
              <p className="text-[11px] sm:text-[13px] text-neutral-600 font-medium leading-tight sm:leading-relaxed">
                Registre os combinados antes de começar a obra e tenha mais segurança na hora de receber pelo serviço.
              </p>
            </div>
          </div>

          {/* Card 4: Recibos e Serviços Extras */}
          <div className="bg-white rounded-2xl border border-neutral-200/90 shadow-xs p-2.5 sm:p-4 flex flex-col justify-between overflow-hidden">
            <div>
              <div className="w-full h-24 min-[360px]:h-28 sm:h-36 rounded-xl mb-2 sm:mb-2.5 bg-neutral-50/80 border border-neutral-100 flex items-center justify-center p-1 sm:p-2 overflow-hidden">
                <img
                  src="/assets/aistudio/04_04f6c511.png"
                  alt="Bônus 04 - Recibos e Serviços Extras"
                  className="max-w-full max-h-full object-contain"
                  loading="lazy"
                />
              </div>
              <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                <span className="text-[9px] min-[360px]:text-[10px] font-black uppercase text-amber-800 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200 inline-block">
                  Bônus 04
                </span>
                <span className="text-[9px] min-[360px]:text-[10px] font-black uppercase text-[#16a34a] bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200 tracking-wide inline-block">
                  GRÁTIS
                </span>
              </div>
              <h4 className="text-xs min-[360px]:text-[13px] sm:text-base font-black text-neutral-950 leading-snug mb-1">
                Recibos e Serviços Extras
              </h4>
              <p className="text-[11px] sm:text-[13px] text-neutral-600 font-medium leading-tight sm:leading-relaxed">
                Comprove pagamentos e cobre por mudanças que o cliente pedir.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
