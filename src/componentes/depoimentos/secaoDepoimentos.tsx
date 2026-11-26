import React from 'react'
import { motion } from 'framer-motion'

export interface ItemDepoimento {
  nome: string
  profissao: string
  texto: string
  estrelas: number
  iniciais: string
}

export interface PropriedadesSecaoDepoimentos {
  depoimentos: ItemDepoimento[]
}

export const SecaoDepoimentos: React.FC<PropriedadesSecaoDepoimentos> = ({
  depoimentos,
}) => {
  const animacaoEntradaSuave = {
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { type: 'spring', stiffness: 350, damping: 25 },
  }

  return (
    <section className="w-full py-16 lg:py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div {...animacaoEntradaSuave} className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1 text-secondary mb-3">
            {Array.from({ length: 5 }).map((_, indice) => (
              <span
                key={indice}
                className="material-symbols-outlined text-xl"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                star
              </span>
            ))}
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-primary font-bold tracking-tight">
            A confiança e o reconhecimento de quem já nos escolheu
          </h2>
          <p className="font-sans text-sm sm:text-base text-neutral-600 mt-2">
            Avaliações espontâneas de clientes satisfeitos com o nosso padrão de qualidade.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {depoimentos.map((depoimento, indice) => (
            <motion.div
              key={indice}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: indice * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-surface-container-lowest p-7 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-primary/10 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-secondary mb-4">
                  {Array.from({ length: depoimento.estrelas }).map((_, indiceEstrela) => (
                    <span
                      key={indiceEstrela}
                      className="material-symbols-outlined text-base"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                  ))}
                </div>
                <p className="font-sans text-sm text-neutral-700 leading-relaxed mb-6 italic">
                  "{depoimento.texto}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-surface-container">
                <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center font-bold text-sm text-emerald-950">
                  {depoimento.iniciais}
                </div>
                <div className="flex flex-col">
                  <span className="font-serif text-base font-bold text-primary">
                    {depoimento.nome}
                  </span>
                  <span className="font-sans text-xs text-neutral-500">
                    {depoimento.profissao}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
