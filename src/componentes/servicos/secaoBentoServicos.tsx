import React from 'react'
import { motion } from 'framer-motion'
import { Emblema } from '@/componentes/comuns/emblema'
import { Botao } from '@/componentes/comuns/botao'

export interface ItemServicoBento {
  id: string
  titulo: string
  subtitulo: string
  descricao: string
  icone: string
  itensDestaque: string[]
  destaquePrincipal?: boolean
  imagem?: string
}

export interface PropriedadesSecaoBentoServicos {
  servicos: ItemServicoBento[]
  aoSolicitarAgendamento: (servico: ItemServicoBento) => void
}

export const SecaoBentoServicos: React.FC<PropriedadesSecaoBentoServicos> = ({
  servicos,
  aoSolicitarAgendamento,
}) => {
  const servicoPrincipal = servicos.find((s) => s.destaquePrincipal) || servicos[0]
  const servicosSecundarios = servicos.filter((s) => s.id !== servicoPrincipal.id)

  return (
    <section id="secao-servicos" className="w-full py-24 bg-surface-container-lowest">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="mb-3">
              <Emblema variante="menta">Especialidades Clínicas</Emblema>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-primary font-bold tracking-tight">
              Apoio especializado com{' '}
              <span className="italic font-normal text-secondary">
                rigor científico e empatia
              </span>
            </h2>
          </div>
          <p className="font-sans text-sm sm:text-base text-neutral-600 max-w-md leading-relaxed">
            Metodologias aprovadas pelo Conselho Federal de Psicologia e instrumentos validados no SATEPSI para diagnósticos precisos e acolhimento contínuo.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 350, damping: 26 }}
            className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 shadow-sm border border-primary/10 flex flex-col justify-between relative overflow-hidden group hover:border-primary/25 transition-all duration-300"
          >
            <div className="space-y-6 relative z-10">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-2xl">
                    {servicoPrincipal.icone}
                  </span>
                </div>
                <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                  Destaque da Clínica
                </span>
              </div>

              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-primary mb-2">
                  {servicoPrincipal.titulo}
                </h3>
                <p className="font-sans text-xs uppercase tracking-widest font-semibold text-secondary mb-4">
                  {servicoPrincipal.subtitulo}
                </p>
                <p className="font-sans text-neutral-600 text-sm sm:text-base leading-relaxed">
                  {servicoPrincipal.descricao}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {servicoPrincipal.itensDestaque.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-emerald-600 text-base">
                      check_circle
                    </span>
                    <span className="font-sans text-xs sm:text-sm text-neutral-700">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-8 border-t border-primary/10 mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
              <span className="font-sans text-xs text-neutral-500">
                Laudos conclusivos para escolas, médicos e suporte judicial
              </span>
              <Botao
                variante="primario"
                tamanho="medio"
                onClick={() => aoSolicitarAgendamento(servicoPrincipal)}
              >
                <span className="flex items-center gap-2">
                  Agendar Avaliação
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </span>
              </Botao>
            </div>
          </motion.div>

          <div className="lg:col-span-5 grid grid-cols-1 gap-6">
            {servicosSecundarios.map((servico, indice) => (
              <motion.div
                key={servico.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  type: 'spring',
                  stiffness: 350,
                  damping: 26,
                  delay: indice * 0.1,
                }}
                className="bg-white rounded-3xl p-6 sm:p-7 shadow-sm border border-primary/10 hover:border-primary/25 transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-surface-container text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      <span className="material-symbols-outlined text-xl">
                        {servico.icone}
                      </span>
                    </div>
                    <span className="font-sans text-xs font-semibold text-neutral-400">
                      0{indice + 2}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-serif text-lg sm:text-xl font-bold text-primary">
                      {servico.titulo}
                    </h4>
                    <p className="font-sans text-[11px] uppercase tracking-wider font-semibold text-secondary mb-2">
                      {servico.subtitulo}
                    </p>
                    <p className="font-sans text-xs sm:text-sm text-neutral-600 leading-relaxed">
                      {servico.descricao}
                    </p>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-primary/5 flex items-center justify-between">
                  <span className="font-sans text-[11px] text-neutral-500">
                    Sessões semanais • Presencial no Méier
                  </span>
                  <button
                    onClick={() => aoSolicitarAgendamento(servico)}
                    className="font-sans text-xs font-bold text-primary hover:text-secondary flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    Saber Mais
                    <span className="material-symbols-outlined text-sm">
                      chevron_right
                    </span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
