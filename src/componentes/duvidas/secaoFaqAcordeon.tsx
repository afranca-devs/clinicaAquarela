import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Emblema } from '@/componentes/comuns/emblema'
import { Botao } from '@/componentes/comuns/botao'

export interface ItemFaq {
  id: string
  pergunta: string
  resposta: string
}

export interface PropriedadesSecaoFaqAcordeon {
  perguntas: ItemFaq[]
  aoClicarContato: () => void
}

export const SecaoFaqAcordeon: React.FC<PropriedadesSecaoFaqAcordeon> = ({
  perguntas,
  aoClicarContato,
}) => {
  const [indiceAberto, setIndiceAberto] = useState<number | null>(0)

  const alternarPergunta = (indice: number) => {
    setIndiceAberto((atual) => (atual === indice ? null : indice))
  }

  return (
    <section id="secao-duvidas" className="w-full py-24 bg-surface-container-lowest">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <Emblema variante="menta">Perguntas Frequentes</Emblema>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-primary font-bold tracking-tight">
            Tire suas dúvidas antes de{' '}
            <span className="italic font-normal text-secondary">iniciar o processo</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-neutral-600 leading-relaxed">
            Transparência e clareza sobre etapas avaliativas, laudos técnicos e sessões de terapia.
          </p>
        </div>

        <div className="space-y-4 mb-20">
          {perguntas.map((item, idx) => {
            const estaAberto = indiceAberto === idx

            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-primary/10 overflow-hidden shadow-sm transition-all duration-200 hover:border-primary/25"
              >
                <button
                  onClick={() => alternarPergunta(idx)}
                  className="w-full py-5 px-6 sm:px-8 flex items-center justify-between text-left cursor-pointer gap-4"
                >
                  <span className="font-serif text-base sm:text-lg font-bold text-primary">
                    {item.pergunta}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300 shrink-0 ${
                      estaAberto ? 'bg-primary text-white rotate-180' : 'bg-surface-container text-primary'
                    }`}
                  >
                    <span className="material-symbols-outlined text-sm">keyboard_arrow_down</span>
                  </div>
                </button>

                <AnimatePresence>
                  {estaAberto && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-6 sm:px-8 pb-6 pt-1 text-neutral-600 font-sans text-sm sm:text-base leading-relaxed border-t border-primary/5">
                        {item.resposta}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>

        <div className="rounded-3xl p-8 sm:p-12 bg-gradient-to-br from-primary to-emerald-950 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 rounded-full bg-emerald-400/10 blur-2xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-white/10 text-emerald-200 border border-white/20 inline-block">
              Atendimento Humanizado no Méier
            </span>
            <h3 className="font-serif text-2xl sm:text-4xl font-bold leading-tight">
              Pronto para dar o primeiro passo em direção ao cuidado e compreensão?
            </h3>
            <p className="font-sans text-sm sm:text-base text-neutral-200 leading-relaxed">
              Fale diretamente com nossa equipe pelo WhatsApp para tirar dúvidas sobre a avaliação ou agendar seu primeiro atendimento.
            </p>
            <div className="pt-4">
              <Botao
                variante="secundario"
                tamanho="grande"
                onClick={aoClicarContato}
              >
                <span className="flex items-center gap-2">
                  Conversar pelo WhatsApp
                  <span className="material-symbols-outlined text-sm">chat</span>
                </span>
              </Botao>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
