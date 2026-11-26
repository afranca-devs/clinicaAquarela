import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Emblema } from '@/componentes/comuns/emblema'

export interface ItemFaq {
  pergunta: string
  resposta: string
}

export interface PropriedadesSecaoDuvidas {
  perguntas: ItemFaq[]
}

export const SecaoDuvidas: React.FC<PropriedadesSecaoDuvidas> = ({
  perguntas,
}) => {
  const [indiceFaqAberto, setIndiceFaqAberto] = useState<number | null>(0)

  const alternarPerguntaFaq = (indice: number) => {
    setIndiceFaqAberto(indiceFaqAberto === indice ? null : indice)
  }

  const animacaoEntradaSuave = {
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { type: 'spring', stiffness: 350, damping: 25 },
  }

  return (
    <section className="w-full py-20 lg:py-28 bg-surface">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div {...animacaoEntradaSuave} className="text-center mb-16">
          <div className="mb-3">
            <Emblema variante="ouro">
              Perguntas Frequentes
            </Emblema>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-primary font-bold tracking-tight">
            Tire suas dúvidas antes do seu atendimento
          </h2>
          <p className="font-sans text-sm sm:text-base text-neutral-600 mt-2">
            Respostas claras e transparentes para as dúvidas mais comuns.
          </p>
        </motion.div>

        <div className="space-y-4">
          {perguntas.map((itemFaq, indice) => {
            const estaAberto = indiceFaqAberto === indice
            return (
              <motion.div
                key={indice}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-surface-container-lowest rounded-2xl border border-primary/10 shadow-sm overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => alternarPerguntaFaq(indice)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
                >
                  <span className="font-serif text-base font-semibold text-primary">
                    {itemFaq.pergunta}
                  </span>
                  <motion.span
                    animate={{ rotate: estaAberto ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="material-symbols-outlined text-secondary text-xl shrink-0"
                  >
                    expand_more
                  </motion.span>
                </button>

                <AnimatePresence>
                  {estaAberto && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 text-sm text-neutral-600 leading-relaxed border-t border-surface-container pt-3">
                        {itemFaq.resposta}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
