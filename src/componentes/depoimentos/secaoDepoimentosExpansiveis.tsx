import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Emblema } from '@/componentes/comuns/emblema'

export interface ItemDepoimentoExpansivel {
  id: string
  iniciais: string
  autor: string
  perfil: string
  relatoResumido: string
  relatoCompleto: string
  estrelas: number
  data: string
}

export interface PropriedadesSecaoDepoimentosExpansiveis {
  depoimentos: ItemDepoimentoExpansivel[]
}

export const SecaoDepoimentosExpansiveis: React.FC<PropriedadesSecaoDepoimentosExpansiveis> = ({
  depoimentos,
}) => {
  const [itemAbertoId, setItemAbertoId] = useState<string | null>(null)

  const alternarItem = (id: string) => {
    setItemAbertoId((atual) => (atual === id ? null : id))
  }

  return (
    <section id="secao-depoimentos" className="w-full py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <Emblema variante="menta">Relatos e Experiências</Emblema>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-primary font-bold tracking-tight">
            Vidas acolhidas com{' '}
            <span className="italic font-normal text-secondary">
              respeito e clareza
            </span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-neutral-600 leading-relaxed">
            O impacto de uma avaliação precisa e de um acompanhamento terapêutico dedicado na rotina de famílias e pacientes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {depoimentos.map((depoimento) => {
            const estaAberto = itemAbertoId === depoimento.id

            return (
              <motion.div
                key={depoimento.id}
                layout
                className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-primary/10 hover:border-primary/25 transition-colors flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-primary/10 text-primary font-serif font-bold text-sm flex items-center justify-center">
                        {depoimento.iniciais}
                      </div>
                      <div>
                        <h4 className="font-serif text-base font-bold text-primary">
                          {depoimento.autor}
                        </h4>
                        <span className="font-sans text-xs text-neutral-500 block">
                          {depoimento.perfil}
                        </span>
                      </div>
                    </div>
                    <div className="flex text-amber-500 text-sm">
                      {Array.from({ length: depoimento.estrelas }).map((_, i) => (
                        <span key={i} className="material-symbols-outlined text-sm">
                          star
                        </span>
                      ))}
                    </div>
                  </div>

                  <p className="font-sans text-sm text-neutral-600 leading-relaxed italic">
                    "{depoimento.relatoResumido}"
                  </p>

                  <AnimatePresence>
                    {estaAberto && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden pt-3 border-t border-primary/10"
                      >
                        <p className="font-sans text-xs sm:text-sm text-neutral-700 leading-relaxed">
                          {depoimento.relatoCompleto}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="pt-4 mt-6 border-t border-primary/5 flex items-center justify-between">
                  <span className="font-sans text-[11px] text-neutral-400">
                    {depoimento.data}
                  </span>
                  <button
                    onClick={() => alternarItem(depoimento.id)}
                    className="font-sans text-xs font-semibold text-primary hover:text-secondary cursor-pointer flex items-center gap-1 transition-colors"
                  >
                    {estaAberto ? 'Ler Menos' : 'Ler Relato Completo'}
                    <span className="material-symbols-outlined text-sm">
                      {estaAberto ? 'expand_less' : 'expand_more'}
                    </span>
                  </button>
                </div>
              </motion.div>
            )
          })}
        </div>

        <div className="mt-12 bg-surface-container-low rounded-2xl p-6 border border-primary/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center">
              <span className="material-symbols-outlined text-xl">verified_user</span>
            </div>
            <div>
              <span className="font-serif text-sm font-bold text-primary block">
                Sigilo e Ética Profissional Garantidos
              </span>
              <span className="font-sans text-xs text-neutral-500">
                Atendimento em estrita conformidade com o Código de Ética do Psicólogo e a LGPD.
              </span>
            </div>
          </div>
          <span className="font-sans text-xs font-bold text-primary px-3 py-1.5 rounded-full bg-white border border-primary/10">
            CRP-05 / Rio de Janeiro
          </span>
        </div>
      </div>
    </section>
  )
}
