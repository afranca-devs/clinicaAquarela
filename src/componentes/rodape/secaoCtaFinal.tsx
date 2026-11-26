import React from 'react'
import { motion } from 'framer-motion'
import { Emblema } from '@/componentes/comuns/emblema'
import { Botao } from '@/componentes/comuns/botao'

export interface PropriedadesSecaoCtaFinal {
  conteudo: {
    nomeEmpresa: string
    telefoneFormatado: string
  }
  aoClicarWhatsapp: () => void
}

export const SecaoCtaFinal: React.FC<PropriedadesSecaoCtaFinal> = ({
  conteudo,
  aoClicarWhatsapp,
}) => {
  const animacaoEntradaSuave = {
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { type: 'spring', stiffness: 350, damping: 25 },
  }

  return (
    <section className="w-full pb-24 lg:pb-32 bg-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          {...animacaoEntradaSuave}
          className="relative rounded-3xl overflow-hidden bg-primary text-on-primary p-8 sm:p-12 lg:p-16 shadow-2xl border border-white/10"
        >
          <div className="absolute -right-20 -bottom-20 w-96 h-96 rounded-full bg-secondary-fixed opacity-30 blur-3xl pointer-events-none" />
          <div className="absolute -left-20 -top-20 w-80 h-80 rounded-full bg-tertiary-fixed-dim opacity-20 blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="mb-4">
                <Emblema variante="translúcido">
                  Atendimento Exclusivo
                </Emblema>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white mb-5 tracking-tight leading-tight font-bold">
                Pronto para viver essa{' '}
                <span className="italic font-normal text-secondary-fixed">
                  experiência de qualidade
                </span>
                ?
              </h2>

              <p className="font-sans text-base text-on-primary-container mb-8 leading-relaxed">
                Converse agora com nossa equipe no WhatsApp para tirar dúvidas e reservar um horário dedicado para você na {conteudo.nomeEmpresa}.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-5">
                <Botao
                  variante="ouro"
                  tamanho="grande"
                  onClick={aoClicarWhatsapp}
                  rotuloAcessivel="Falar no WhatsApp Oficial"
                  className="text-emerald-950 font-bold shadow-2xl"
                >
                  <span className="material-symbols-outlined text-2xl text-emerald-950">
                    chat
                  </span>
                  <span className="text-emerald-950 font-bold">Falar no WhatsApp Oficial</span>
                </Botao>

                <div className="flex items-center gap-3 text-on-primary-container px-2">
                  <span className="material-symbols-outlined text-secondary-fixed text-2xl">
                    call
                  </span>
                  <div className="flex flex-col">
                    <span className="font-sans text-xs uppercase tracking-wider">
                      Atendimento Telefônico
                    </span>
                    <span className="font-serif text-lg font-bold text-white">
                      {conteudo.telefoneFormatado}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="p-6 sm:p-7 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-xl flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 font-sans text-xs font-semibold">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span>Equipe Online Agora</span>
                  </div>
                  <span className="material-symbols-outlined text-secondary-fixed text-xl">
                    verified
                  </span>
                </div>

                <div className="flex items-start gap-3 pt-1">
                  <span className="material-symbols-outlined text-secondary-fixed text-2xl shrink-0 mt-0.5">
                    speed
                  </span>
                  <div>
                    <h4 className="font-sans text-sm font-bold text-white">
                      Resposta Ágil
                    </h4>
                    <p className="font-sans text-xs text-on-primary-container mt-0.5 leading-relaxed">
                      Tempo médio de resposta no WhatsApp: menos de 5 minutos.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-secondary-fixed/15 border border-secondary-fixed/30 flex items-start gap-3">
                  <span className="material-symbols-outlined text-secondary-fixed text-xl shrink-0 mt-0.5">
                    event_available
                  </span>
                  <p className="font-sans text-xs text-secondary-fixed font-medium leading-relaxed">
                    Vagas e horários limitados para atendimento esta semana.
                  </p>
                </div>

                <Botao
                  variante="secundario"
                  tamanho="medio"
                  onClick={aoClicarWhatsapp}
                  className="w-full bg-white text-emerald-950 font-bold hover:bg-neutral-100"
                >
                  <span className="text-emerald-950 font-bold">Garantir Meu Horário</span>
                  <span className="material-symbols-outlined text-base text-emerald-950">
                    arrow_forward
                  </span>
                </Botao>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
