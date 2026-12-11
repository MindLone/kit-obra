import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const REVIEWS = [
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-10-20_at_3.27.52_PM__2__ae768642.jpeg',
    alt: 'Cliente elogiando facilidade do sistema no WhatsApp',
    caption: 'Profissional confirmou: "Esse sistema é fácil de manusear? É sim, sem complicação!"',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-10-20_at_3.27.50_PM__1__18acd05f.jpeg',
    alt: 'Cliente agradecendo o envio do material',
    caption: 'Cliente agradecendo: "Grato queridão, que Deus continue abençoando!"',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-10-20_at_3.27.52_PM_6ca0ca7e.jpeg',
    alt: 'Cliente confirmando acesso prático no celular',
    caption: 'Acesso rápido no celular: "A tabela está bem simples de entender e utilizar."',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-10-20_at_3.27.51_PM__2__241f8b34.jpeg',
    alt: 'Cliente confirmando compra e recebendo acesso no WhatsApp',
    caption: 'Compra confirmada e acesso liberado imediatamente no WhatsApp.',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-10-20_at_3.27.50_PM_a75207e5.jpeg',
    alt: 'Cliente confirmando compra pelo WhatsApp',
    caption: 'Cliente confirmou compra: "Já comprei!" e recebeu o acesso na mesma hora.',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-10-20_at_3.27.52_PM__3__0e519c3f.jpeg',
    alt: 'Conversa e áudios de atendimento no WhatsApp',
    caption: 'Atendimento direto e envio da plataforma completa de R$ 9,90.',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-10-20_at_3.27.52_PM__1__86e86e20.jpeg',
    alt: 'Pagamento feito via Pix e acesso enviado',
    caption: 'Pagamento confirmado e liberação direta no WhatsApp.',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-10-20_at_3.27.51_PM__1__435fb668.jpeg',
    alt: 'Mais um cliente garantindo o kit',
    caption: 'Mais um profissional garantindo a tabela de preços 2026.',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-10-20_at_3.27.51_PM_85996df0.jpeg',
    alt: 'Envio da tabela completa e calculadoras',
    caption: 'Tabela completa e bônus entregues no WhatsApp.',
  },
];

export const ReviewsCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? REVIEWS.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-4 sm:py-6">
      <div className="max-w-[420px] sm:max-w-[460px] mx-auto text-center px-2">
        {/* Título e Subtítulo idênticos em tamanho, fonte e formato ao Perguntas Frequentes */}
        <div className="text-center mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 uppercase tracking-tight">
            MILHARES DE CLIENTES SATISFEITOS
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 mt-1">
            Garanta também o seu diretamente pelo WhatsApp:
          </p>
        </div>

        {/* Card Limpo, Fundo Branco, Borda Azul Suave, Sem sombras pesadas */}
        <div className="bg-white rounded-2xl border-2 border-blue-400 p-3 sm:p-4 text-center">
          {/* Imagem do Print em Fundo Claro, Sem molduras pretas */}
          <div className="relative w-full max-w-[320px] sm:max-w-[340px] mx-auto rounded-xl overflow-hidden border border-neutral-200 bg-neutral-50">
            <img
              src={REVIEWS[currentIndex].src}
              alt={REVIEWS[currentIndex].alt}
              className="w-full h-auto block select-none"
              loading="lazy"
            />

            {/* Contador Simples no topo */}
            <span className="absolute top-2 right-2 bg-neutral-900/80 text-white text-[11px] font-bold px-2 py-0.5 rounded-md">
              {currentIndex + 1} de {REVIEWS.length}
            </span>
          </div>

          {/* Comentário / Legenda abaixo da imagem */}
          <p className="text-xs sm:text-[13px] font-bold text-neutral-800 mt-2.5 min-h-[34px] flex items-center justify-center text-center leading-snug">
            {REVIEWS[currentIndex].caption}
          </p>

          {/* Botões Grandes e Fáceis de Clicar no Celular */}
          <div className="grid grid-cols-2 gap-2 mt-3 pt-2 border-t border-neutral-100">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Ver print anterior"
              className="min-h-[48px] py-2.5 px-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-black text-xs sm:text-sm rounded-xl flex items-center justify-center gap-1.5 cursor-pointer touch-manipulation uppercase"
            >
              <ChevronLeft className="w-5 h-5 stroke-[3]" />
              <span>Anterior</span>
            </button>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Ver próximo print"
              className="min-h-[48px] py-2.5 px-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-black text-xs sm:text-sm rounded-xl flex items-center justify-center gap-1.5 cursor-pointer touch-manipulation uppercase"
            >
              <span>Próximo</span>
              <ChevronRight className="w-5 h-5 stroke-[3]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
