import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { APP_CONFIG } from '../config/appConfig';
import { PlayrateVideoPlayer } from './PlayrateVideoPlayer';

interface HeroProps {
  onStartCalculation: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStartCalculation }) => {
  return (
    <section className="bg-white border-b border-neutral-200 pt-7 pb-7 sm:pt-10 sm:pb-12 px-3 sm:px-4">
      <div className="max-w-3xl mx-auto text-center">

        {/* Título Principal em Caixa Alta com Marca-Texto Amarelo em MÃO DE OBRA */}
        <h1 className="text-3xl min-[360px]:text-[34px] min-[400px]:text-4xl sm:text-5xl lg:text-6xl font-black text-neutral-950 tracking-tight uppercase leading-[1.12] mb-3.5">
          SAIBA QUANTO COBRAR PELA SUA{' '}
          <span className="relative inline-block whitespace-nowrap mt-1 min-[400px]:mt-0">
            <span className="relative z-10 px-2 py-0.5 text-neutral-950 font-black">
              MÃO DE OBRA
            </span>
            <span className="absolute inset-0 bg-amber-400 rounded-md -rotate-1 -skew-x-2 shadow-xs"></span>
          </span>
        </h1>

        {/* Subtítulo Conforme Solicitado */}
        <p className="text-base min-[380px]:text-[17px] sm:text-xl font-bold text-neutral-800 max-w-xl mx-auto mb-2 leading-snug sm:leading-relaxed antialiased">
          Consulte uma tabela pronta com preços de serviços de obra e reforma para passar{' '}
          <strong className="font-black text-neutral-950">orçamentos justos sem medo de errar.</strong>
        </p>

        {/* VÍDEO VERTICAL VSL PLAYRATE 9:16 LOGO ABAIXO DO SUBTÍTULO */}
        <PlayrateVideoPlayer />

        {/* CTA Principal Full-Width alinhado com o vídeo */}
        <div className="w-full max-w-[360px] min-[400px]:max-w-[400px] sm:max-w-[440px] md:max-w-[460px] mx-auto mb-3 px-2 sm:px-0">
          <button
            onClick={onStartCalculation}
            className="w-full min-h-[58px] py-4 px-4 bg-amber-600 hover:bg-amber-700 active:bg-amber-800 text-white font-black text-base sm:text-lg tracking-wide rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2.5 cursor-pointer touch-manipulation uppercase transform active:scale-[0.99]"
          >
            <span className="text-xl sm:text-2xl select-none leading-none inline-block animate-pulse" role="img" aria-label="apontando">👉</span>
            <span>{APP_CONFIG.heroCta}</span>
          </button>
        </div>

        {/* Garantia */}
        <div className="mt-2 flex items-center justify-center gap-1.5 text-xs sm:text-sm text-neutral-600 font-semibold">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Acesso imediato direto no celular</span>
        </div>
      </div>
    </section>
  );
};
