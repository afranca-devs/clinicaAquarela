import React from 'react'
import { motion } from 'framer-motion'
import { Emblema } from '@/componentes/comuns/emblema'
import { Botao } from '@/componentes/comuns/botao'
import { DeslizadorComparativo } from '@/componentes/resultados/deslizadorComparativo'

export interface PropriedadesSecaoResultados {
  imagemAntes: string
  imagemDepois: string
  rotuloAntes?: string
  rotuloDepois?: string
  aoSolicitarCatalogo: () => void
}

export const SecaoResultados: React.FC<PropriedadesSecaoResultados> = ({
  imagemAntes,
  imagemDepois,
  rotuloAntes,
  rotuloDepois,
  aoSolicitarCatalogo,
}) => {
  const animacaoEntradaSuave = {
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { type: 'spring', stiffness: 350, damping: 25 },
  }

  return (
    <section className="w-full bg-surface-container-low py-20 lg:py-28 border-y border-primary/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div {...animacaoEntradaSuave} className="lg:col-span-5 space-y-6">
            <div>
              <Emblema variante="ouro">
                Resultados Reais Documentados
              </Emblema>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl text-primary tracking-tight font-bold">
              A transformação que honra a sua{' '}
              <span className="italic font-normal">identidade e exigência</span>
            </h2>

            <p className="font-sans text-sm sm:text-base text-neutral-600 leading-relaxed">
              Cada cliente possui necessidades exclusivas. Nosso método combina materiais de ponta, processos detalhados e acabamento impecável para entregar o resultado que você procura.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-primary-fixed/40 flex items-center justify-center text-primary shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-xl">
                    verified_user
                  </span>
                </div>
                <div>
                  <h4 className="font-serif text-base font-bold text-primary">
                    Precisão & Acabamento Impecável
                  </h4>
                  <p className="font-sans text-xs text-neutral-600 mt-0.5 leading-relaxed">
                    Atenção milimétrica aos detalhes para um resultado que supera as expectativas.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-secondary-fixed/40 flex items-center justify-center text-secondary shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-xl">
                    award_star
                  </span>
                </div>
                <div>
                  <h4 className="font-serif text-base font-bold text-primary">
                    Garantia & Longevidade
                  </h4>
                  <p className="font-sans text-xs text-neutral-600 mt-0.5 leading-relaxed">
                    Tranquilidade e satisfação comprovada por clientes exigentes.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-3">
              <Botao
                variante="primario"
                tamanho="medio"
                onClick={aoSolicitarCatalogo}
                className="text-white font-semibold"
              >
                <span className="material-symbols-outlined text-lg text-white">
                  photo_library
                </span>
                <span className="text-white font-semibold">Solicitar Catálogo de Casos</span>
              </Botao>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 350, damping: 25 }}
            className="lg:col-span-7"
          >
            <DeslizadorComparativo
              imagemAntes={imagemAntes}
              imagemDepois={imagemDepois}
              rotuloAntes={rotuloAntes}
              rotuloDepois={rotuloDepois}
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
