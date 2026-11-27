import React from 'react'
import { motion } from 'framer-motion'
import { Botao } from '@/componentes/comuns/botao'
import { Emblema } from '@/componentes/comuns/emblema'

export interface PropriedadesHeroiVelaris {
  conteudo: {
    seloHeroi: string
    tituloHeroiPrincipal: string
    tituloHeroiDestaque: string
    subtituloHeroi: string
    botaoAgendamentoHeroi: string
    botaoSecundarioHeroi: string
    indicador1Valor: string
    indicador1Rotulo: string
    indicador2Valor: string
    indicador2Rotulo: string
    indicador3Valor: string
    indicador3Rotulo: string
    imagemHeroi: string
    imagemSecundaria?: string
    diferencialHeroi1: string
    diferencialHeroi2: string
  }
  aoClicarAgendamento: () => void
  aoClicarServicos: () => void
}

export const HeroiVelaris: React.FC<PropriedadesHeroiVelaris> = ({
  conteudo,
  aoClicarAgendamento,
  aoClicarServicos,
}) => {
  return (
    <section className="relative min-h-[92vh] flex items-center pt-28 pb-20 overflow-hidden bg-gradient-to-b from-surface via-surface-container-low to-surface">
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-primary/10 blur-3xl animate-pulse" />
        <div className="absolute top-1/3 -right-24 w-80 h-80 rounded-full bg-secondary/15 blur-3xl" />
        <div className="absolute -bottom-20 left-1/4 w-96 h-96 rounded-full bg-primary-fixed/20 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 350, damping: 28 }}
            className="lg:col-span-7 space-y-6"
          >
            <div>
              <Emblema variante="menta">
                {conteudo.seloHeroi}
              </Emblema>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-primary font-bold tracking-tight leading-[1.12]">
              {conteudo.tituloHeroiPrincipal}{' '}
              <span className="italic font-normal text-secondary underline decoration-secondary/30 decoration-wavy">
                {conteudo.tituloHeroiDestaque}
              </span>
            </h1>

            <p className="font-sans text-base sm:text-lg text-neutral-600 leading-relaxed max-w-2xl">
              {conteudo.subtituloHeroi}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Botao
                variante="primario"
                tamanho="grande"
                onClick={aoClicarAgendamento}
              >
                <span className="flex items-center gap-2">
                  {conteudo.botaoAgendamentoHeroi}
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </span>
              </Botao>
              <Botao
                variante="contorno"
                tamanho="grande"
                onClick={aoClicarServicos}
              >
                {conteudo.botaoSecundarioHeroi}
              </Botao>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-primary/10 max-w-xl">
              <div>
                <span className="font-serif text-2xl sm:text-3xl font-bold text-primary block">
                  {conteudo.indicador1Valor}
                </span>
                <span className="font-sans text-xs text-neutral-500">
                  {conteudo.indicador1Rotulo}
                </span>
              </div>
              <div>
                <span className="font-serif text-2xl sm:text-3xl font-bold text-primary block">
                  {conteudo.indicador2Valor}
                </span>
                <span className="font-sans text-xs text-neutral-500">
                  {conteudo.indicador2Rotulo}
                </span>
              </div>
              <div>
                <span className="font-serif text-2xl sm:text-3xl font-bold text-primary block">
                  {conteudo.indicador3Valor}
                </span>
                <span className="font-sans text-xs text-neutral-500">
                  {conteudo.indicador3Rotulo}
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25, delay: 0.15 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white">
                <img
                  src={conteudo.imagemHeroi}
                  alt="Consultório Clínica Aquarela no Méier"
                  className="w-full h-[420px] sm:h-[480px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-xs uppercase tracking-widest font-semibold text-emerald-200 block">
                    Ambiente Terapêutico
                  </span>
                  <span className="font-serif text-lg font-bold">
                    Estrutura física acolhedora no Méier
                  </span>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35, type: 'spring' }}
                className="absolute -bottom-6 -right-4 sm:-right-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-primary/10 max-w-[240px]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
                    <span className="material-symbols-outlined text-xl">verified</span>
                  </div>
                  <div>
                    <span className="font-sans text-[11px] uppercase tracking-wider text-neutral-500 font-semibold block">
                      Validação SATEPSI
                    </span>
                    <span className="font-serif text-xs font-bold text-primary">
                      Testes Oficiais do CFP
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
