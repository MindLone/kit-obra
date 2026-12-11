import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_DATA: FaqItem[] = [
  {
    question: "1. O que eu vou receber?",
    answer: "Você recebe acesso imediato à Plataforma Digital (que funciona como um App direto no celular e no computador), com a Tabela Completa de Preços de Mão de Obra 2026, a Calculadora Automática e todos os 4 bônus exclusivos inclusos."
  },
  {
    question: "2. A tabela serve para quais serviços?",
    answer: "A plataforma traz mais de 80 serviços de construção civil e reformas: alvenaria, pisos, porcelanato, reboco, pintura, hidráulica, elétrica, telhados e muito mais."
  },
  {
    question: "3. É difícil usar no celular?",
    answer: "Não. A plataforma foi pensada para o uso rápido na obra: você abre no celular, escolhe o serviço e já vê o valor de referência na hora, sem precisar de computador ou programas complicados."
  },
  {
    question: "4. Como vou receber o acesso?",
    answer: "O acesso é 100% digital e imediato. Logo após a confirmação do pagamento de R$ 9,90, você recebe o link de acesso exclusivo direto no seu e-mail e no WhatsApp."
  },
  {
    question: "5. E se eu comprar e não gostar?",
    answer: "Você tem 7 dias de garantia incondicional. Você pode acessar todo o conteúdo e, caso ache que não valeu a pena, basta pedir o reembolso com 1 clique."
  }
];

export const Faq: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex(prev => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="scroll-mt-6 py-4">
      <div className="max-w-xl mx-auto">
        {/* Título simples com negrito moderado */}
        <div className="text-center mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 uppercase tracking-tight">
            Perguntas Frequentes
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 mt-1">
            Toque na dúvida para ver a resposta:
          </p>
        </div>

        {/* Acordeão com negrito equilibrado (sem ultra bold) e boa legibilidade */}
        <div className="divide-y divide-neutral-200 border border-neutral-300 bg-white rounded-2xl shadow-xs overflow-hidden">
          {FAQ_DATA.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={index} className="transition-colors">
                <button
                  type="button"
                  onClick={() => toggleItem(index)}
                  className="w-full py-4 px-4 sm:px-5 flex items-center justify-between text-left gap-3 focus:outline-hidden hover:bg-neutral-50 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-lg font-bold text-neutral-800 leading-snug">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-neutral-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-amber-600' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-5 pb-4 pt-1 text-sm sm:text-base font-normal text-neutral-700 leading-relaxed bg-neutral-50/50 border-t border-neutral-100">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
