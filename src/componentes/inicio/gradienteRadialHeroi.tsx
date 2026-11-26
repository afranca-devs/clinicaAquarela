import React from 'react'
import { motion } from 'framer-motion'
import { unificarClasses } from '@/utils/utilitarios'
import { Botao } from '@/componentes/comuns/botao'
import { Emblema } from '@/componentes/comuns/emblema'

export interface PropriedadesGradienteRadialHeroi {
  categoriaBadge: string
  tituloPrincipal: string
  textoDestaqueTitulo: string
  subtitulo: string
  textoBotaoPrincipal: string
  aoClicarBotaoPrincipal: () => void
  textoBotaoSecundario: string
  aoClicarBotaoSecundario: () => void
  imagemDoutora: string
  nomeDoutora: string
  registroProfissional: string
  quantidadeSorrisos: string
  notaGoogle: string
  localizacaoCurta: string
  classeNome?: string
}

export const GradienteRadialHeroi: React.FC<PropriedadesGradienteRadialHeroi> = ({
  categoriaBadge,
  tituloPrincipal,
  textoDestaqueTitulo,
  subtitulo,
  textoBotaoPrincipal,
  aoClicarBotaoPrincipal,
  textoBotaoSecundario,
  aoClicarBotaoSecundario,
  imagemDoutora,
  nomeDoutora,
  registroProfissional,
  quantidadeSorrisos,
  notaGoogle,
  localizacaoCurta,
  classeNome,
}) => {
  return (
    <section
      className={unificarClasses(
        'relative w-full overflow-hidden bg-primary text-on-primary py-16 lg:py-24',
        classeNome
      )}
    >
      <div className="absolute inset-0 pointer-events-none opacity-40 overflow-hidden mix-blend-screen">
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-primary-fixed blur-3xl"
        />
        <motion.div
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.5, 0.7, 0.5] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/3 -right-24 w-[32rem] h-[32rem] rounded-full bg-secondary-fixed blur-[100px]"
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-24 left-1/3 w-80 h-80 rounded-full bg-tertiary-fixed blur-3xl"
        />
      </div>

      <div className="absolute inset-0 opacity-[0.04] pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 350, damping: 28 }}
            className="lg:col-span-7 flex flex-col items-start z-10"
          >
            <div className="mb-5">
              <Emblema
                variante="translúcido"
                icone={
                  <span className="w-2 h-2 rounded-full bg-secondary-fixed animate-ping" />
                }
              >
                {categoriaBadge}
              </Emblema>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] text-white mb-5 tracking-tight leading-[1.12]">
              {tituloPrincipal}{' '}
              <span className="italic font-normal text-secondary-fixed">
                {textoDestaqueTitulo}
              </span>
            </h1>

            <p className="font-sans text-base sm:text-lg text-on-primary-container max-w-2xl mb-8 leading-relaxed">
              {subtitulo}
            </p>

            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-10">
              <Botao
                variante="ouro"
                tamanho="grande"
                onClick={aoClicarBotaoPrincipal}
                rotuloAcessivel={textoBotaoPrincipal}
                className="w-full sm:w-auto text-emerald-950 font-bold shadow-2xl"
              >
                <span className="text-emerald-950 font-bold">{textoBotaoPrincipal}</span>
                <span className="material-symbols-outlined text-[20px] text-emerald-950 font-bold">
                  arrow_forward
                </span>
              </Botao>

              <Botao
                variante="secundario"
                tamanho="grande"
                onClick={aoClicarBotaoSecundario}
                rotuloAcessivel={textoBotaoSecundario}
                className="w-full sm:w-auto bg-white/10 text-white font-semibold hover:bg-white/20 border-white/20"
              >
                <span className="material-symbols-outlined text-[20px] text-white">
                  spa
                </span>
                <span className="text-white font-semibold">{textoBotaoSecundario}</span>
              </Botao>
            </div>

            <div className="w-full grid grid-cols-3 gap-3 p-4 sm:p-5 bg-white/5 rounded-2xl backdrop-blur-md border border-white/10 shadow-lg">
              <div className="flex flex-col">
                <span className="font-serif text-2xl sm:text-3xl text-secondary-fixed font-bold">
                  {quantidadeSorrisos}
                </span>
                <span className="font-sans text-xs sm:text-sm text-on-primary-container">
                  Atendimentos realizados
                </span>
              </div>

              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  <span className="font-serif text-2xl sm:text-3xl text-secondary-fixed font-bold">
                    {notaGoogle}
                  </span>
                  <span
                    className="material-symbols-outlined text-secondary-fixed text-lg"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                </div>
                <span className="font-sans text-xs sm:text-sm text-on-primary-container">
                  Google Avaliações
                </span>
              </div>

              <div className="flex flex-col">
                <span className="font-serif text-2xl sm:text-3xl text-secondary-fixed font-bold">
                  Méier
                </span>
                <span className="font-sans text-xs sm:text-sm text-on-primary-container">
                  {localizacaoCurta}
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 26, delay: 0.15 }}
            className="lg:col-span-5 relative mt-6 lg:mt-0"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute -inset-4 bg-gradient-to-tr from-secondary/40 via-surface-tint/30 to-transparent rounded-3xl blur-2xl pointer-events-none" />

              <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-surface-container-highest border border-white/15">
                <img
                  src={imagemDoutora}
                  alt={nomeDoutora}
                  fetchPriority="high"
                  width="480"
                  height="460"
                  className="w-full h-[440px] sm:h-[480px] object-cover"
                />

                <div className="absolute bottom-4 left-4 right-4 p-3 sm:p-4 rounded-2xl bg-primary-container/90 backdrop-blur-xl text-on-primary flex items-center gap-3 shadow-xl border border-white/15">
                  <div className="w-10 h-10 rounded-full bg-secondary-fixed/25 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-secondary-fixed text-xl">
                      verified
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-sans text-base font-semibold text-white">
                      {nomeDoutora}
                    </span>
                    <span className="font-sans text-xs text-on-primary-container">
                      Excelência Técnica • {registroProfissional}
                    </span>
                  </div>
                </div>
              </div>

              <motion.div
                whileHover={{ y: -4, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                className="hidden sm:flex absolute -top-5 -left-5 bg-surface-container-lowest text-primary rounded-2xl p-3.5 shadow-2xl items-center gap-3 border border-primary/10 backdrop-blur-md"
              >
                <div className="w-10 h-10 rounded-xl bg-primary-fixed/40 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-2xl">
                    verified_user
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-sans text-[11px] uppercase tracking-wider text-neutral-500 font-bold">
                    Padrão de Atendimento
                  </span>
                  <span className="font-sans text-sm font-bold text-primary">
                    Alta Precisão
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default GradienteRadialHeroi
