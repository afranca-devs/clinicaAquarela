import React from 'react'
import { motion } from 'framer-motion'
import { Emblema } from '@/componentes/comuns/emblema'

export interface PropriedadesSecaoSobre {
  conteudo: {
    nomeEmpresa: string
    registroProfissional: string
    enderecoCompleto: string
    linkMapa: string
    imagemSobre?: string
    edificio?: string
  }
  aoAbrirWhatsapp: () => void
}

export const SecaoSobre: React.FC<PropriedadesSecaoSobre> = ({
  conteudo,
}) => {
  const animacaoEntradaSuave = {
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { type: 'spring', stiffness: 350, damping: 25 },
  }

  const imagemExibicao = conteudo.imagemSobre || '/assets/doutoraJessica.png'

  return (
    <section className="w-full bg-surface-container-low py-20 lg:py-28 border-t border-primary/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <motion.div {...animacaoEntradaSuave} className="lg:col-span-5 flex flex-col gap-4">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-surface-container-highest border border-primary/10">
              <img
                src={imagemExibicao}
                alt={conteudo.nomeEmpresa}
                className="w-full h-[460px] sm:h-[480px] object-cover object-[center_15%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="font-sans text-[11px] uppercase tracking-widest text-secondary-fixed font-bold">
                  Responsável Técnico
                </span>
                <h3 className="font-serif text-2xl font-bold text-white mt-1">
                  {conteudo.nomeEmpresa}
                </h3>
                <p className="font-sans text-xs text-on-primary-container">
                  Dedicação & Excelência Técnica • {conteudo.registroProfissional}
                </p>
              </div>
            </div>

            <div className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-primary/10">
              <div className="flex items-center gap-3 mb-1.5">
                <span className="material-symbols-outlined text-secondary text-2xl">
                  verified
                </span>
                <span className="font-serif text-base font-bold text-primary">
                  Formação & Reconhecimento
                </span>
              </div>
              <p className="font-sans text-xs text-neutral-600 leading-relaxed">
                Atualização contínua com os mais modernos protocolos e tecnologias do setor, garantindo segurança e tranquilidade.
              </p>
            </div>
          </motion.div>

          <motion.div {...animacaoEntradaSuave} className="lg:col-span-7 space-y-6 lg:pl-6">
            <div>
              <Emblema variante="padrao">
                Nossa Filosofia
              </Emblema>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl text-primary font-bold tracking-tight">
              Atendimento exclusivo com foco em cada detalhe
            </h2>

            <p className="font-sans text-base text-neutral-700 leading-relaxed italic">
              "Acreditamos que a verdadeira excelência está na escuta atenta e no cuidado personalizado para oferecer a melhor experiência a cada cliente."
            </p>

            <p className="font-sans text-sm text-neutral-600 leading-relaxed">
              Nosso espaço foi planejado para oferecer total conforto, pontualidade e tranquilidade. Cada etapa é realizada com transparência, materiais de primeira linha e respeito ao seu tempo.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-surface-container-lowest shadow-sm border border-primary/10 flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary text-2xl">
                  timer
                </span>
                <div>
                  <h5 className="font-serif text-sm font-bold text-primary">
                    Pontualidade & Atenção
                  </h5>
                  <p className="font-sans text-xs text-neutral-600 mt-0.5">
                    Horários reservados exclusivamente para atender você sem pressa.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-surface-container-lowest shadow-sm border border-primary/10 flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary text-2xl">
                  location_on
                </span>
                <div>
                  <h5 className="font-serif text-sm font-bold text-primary">
                    Localização Privilegiada
                  </h5>
                  <p className="font-sans text-xs text-neutral-600 mt-0.5">
                    Fácil acesso, segurança e conveniência para você e sua família.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <div className="w-full h-56 rounded-2xl overflow-hidden shadow-md relative border border-primary/10 bg-surface-container-low">
                <iframe
                  title="Localização no Google Maps"
                  src="https://maps.google.com/maps?q=-22.903529,-43.2825944&hl=pt-BR&z=17&output=embed"
                  className="w-full h-[calc(100%+68px)] -mt-16 border-0 pointer-events-auto"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="absolute bottom-2 left-2 right-2 bg-surface-container-lowest/95 backdrop-blur-md px-3.5 py-2 rounded-xl flex items-center justify-between shadow-md border border-primary/10">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-secondary text-lg">
                      pin_drop
                    </span>
                    <span className="font-sans text-xs font-semibold text-primary truncate max-w-[200px] sm:max-w-xs">
                      {conteudo.enderecoCompleto}
                    </span>
                  </div>
                  <a
                    href={conteudo.linkMapa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans text-xs text-secondary hover:text-primary font-bold whitespace-nowrap ml-2"
                  >
                    Abrir Rota →
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
