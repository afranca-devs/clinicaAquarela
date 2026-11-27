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
}

export interface PropriedadesSecaoBentoServicos {
  servicos: ItemServicoBento[]
  aoSolicitarAgendamento: (servico: ItemServicoBento) => void
}

export const SecaoBentoServicos: React.FC<PropriedadesSecaoBentoServicos> = ({
  servicos,
  aoSolicitarAgendamento,
}) => {
  const servicoPrincipal =
    servicos.find((s) => s.destaquePrincipal) || servicos[0]
  const servicosSecundarios = servicos.filter(
    (s) => s.id !== servicoPrincipal.id
  )

  const etapasDiagnostico = [
    {
      etapa: '01',
      titulo: 'Anamnese & Histórico',
      descricao: 'Investigação aprofundada do desenvolvimento e rotina',
      corBorda: 'border-emerald-200/80',
      corFundo: 'bg-emerald-50/70 text-emerald-900',
      icone: 'clinical_notes',
    },
    {
      etapa: '02',
      titulo: 'Testes SATEPSI',
      descricao: 'Baterias oficiais aprovadas pelo Conselho de Psicologia',
      corBorda: 'border-sky-200/80',
      corFundo: 'bg-sky-50/70 text-sky-900',
      icone: 'verified',
    },
    {
      etapa: '03',
      titulo: 'Mapeamento TDAH/TEA',
      descricao: 'Análise de funções executivas, atenção e memória',
      corBorda: 'border-purple-200/80',
      corFundo: 'bg-purple-50/70 text-purple-900',
      icone: 'neurology',
    },
    {
      etapa: '04',
      titulo: 'Laudo & Plano Prático',
      descricao: 'Devolutiva com orientações médicas e pedagógicas',
      corBorda: 'border-amber-200/80',
      corFundo: 'bg-amber-50/70 text-amber-900',
      icone: 'assignment_turned_in',
    },
  ]

  const demandasFrequentes = [
    {
      titulo: 'TDAH & Desatenção',
      descricao: 'Falta de foco, impulsividade e desorganização',
      icone: 'center_focus_strong',
    },
    {
      titulo: 'TEA (Autismo)',
      descricao: 'Comunicação, interação social e rotinas',
      icone: 'diversity_1',
    },
    {
      titulo: 'Dificuldades Escolares',
      descricao: 'Leitura, escrita, dislexia e discalculia',
      icone: 'auto_stories',
    },
    {
      titulo: 'Memória & Atenção',
      descricao: 'Declínio cognitivo, queixas de esquecimentos',
      icone: 'psychology',
    },
  ]

  const diferenciaisProcesso = [
    {
      rotulo: '5 a 8 Sessões',
      detalhe: 'Aplicação presencial humanizada sem sobrecarga ao paciente',
      icone: 'calendar_month',
    },
    {
      rotulo: 'Escuta Integrada',
      detalhe: 'Contato com escola e equipe médica quando necessário',
      icone: 'forum',
    },
    {
      rotulo: 'Devolutiva Prática',
      detalhe: 'Orientações claras para famílias, terapeutas e professores',
      icone: 'task_alt',
    },
  ]

  const estilosCardsSecundarios = [
    {
      fundo: 'bg-gradient-to-br from-white via-amber-50/30 to-amber-100/20',
      borda: 'border-amber-200/60 hover:border-amber-400/80',
      iconeFundo: 'bg-amber-100 text-amber-800',
      destaqueSubtitulo: 'text-amber-800',
    },
    {
      fundo: 'bg-gradient-to-br from-white via-indigo-50/30 to-purple-50/20',
      borda: 'border-indigo-200/60 hover:border-indigo-400/80',
      iconeFundo: 'bg-indigo-100 text-indigo-800',
      destaqueSubtitulo: 'text-indigo-800',
    },
    {
      fundo: 'bg-gradient-to-br from-white via-emerald-50/30 to-teal-50/20',
      borda: 'border-emerald-200/60 hover:border-emerald-400/80',
      iconeFundo: 'bg-emerald-100 text-emerald-800',
      destaqueSubtitulo: 'text-emerald-800',
    },
  ]

  return (
    <section
      id="secao-servicos"
      className="w-full py-24 bg-gradient-to-b from-surface via-surface-container-low/40 to-surface"
    >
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
            Metodologias aprovadas pelo Conselho Federal de Psicologia e
            instrumentos validados no SATEPSI para diagnósticos precisos e
            acolhimento contínuo.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 350, damping: 26 }}
            className="lg:col-span-7 bg-gradient-to-br from-white via-sky-50/20 to-emerald-50/30 rounded-3xl p-8 sm:p-10 shadow-lg shadow-primary/5 border border-primary/15 flex flex-col justify-between relative overflow-hidden group hover:border-primary/30 transition-all duration-300"
          >
            <div className="space-y-5 relative z-10">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-primary text-white flex items-center justify-center shadow-md shadow-primary/20">
                  <span className="material-symbols-outlined text-2xl">
                    {servicoPrincipal.icone}
                  </span>
                </div>
                <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-emerald-100/80 text-emerald-900 border border-emerald-300/60 shadow-sm">
                  Destaque da Clínica
                </span>
              </div>

              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-primary mb-2">
                  {servicoPrincipal.titulo}
                </h3>
                <p className="font-sans text-xs uppercase tracking-widest font-semibold text-secondary mb-2.5">
                  {servicoPrincipal.subtitulo}
                </p>
                <p className="font-sans text-neutral-600 text-sm sm:text-base leading-relaxed">
                  {servicoPrincipal.descricao}
                </p>
              </div>

              <div>
                <span className="text-[11px] uppercase tracking-wider font-bold text-primary/70 block mb-2.5">
                  Etapas Integradas da Investigação Clínica:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {etapasDiagnostico.map((etapa) => (
                    <div
                      key={etapa.etapa}
                      className={`p-3 rounded-2xl border ${etapa.corBorda} ${etapa.corFundo} flex items-start gap-2.5 shadow-xs`}
                    >
                      <span className="material-symbols-outlined text-lg mt-0.5 opacity-80">
                        {etapa.icone}
                      </span>
                      <div>
                        <div className="font-sans font-bold text-xs tracking-tight">
                          {etapa.etapa}. {etapa.titulo}
                        </div>
                        <div className="font-sans text-[11px] opacity-80 leading-snug mt-0.5">
                          {etapa.descricao}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[11px] uppercase tracking-wider font-bold text-primary/70 block mb-2.5">
                  Demandas Clínicas Frequentes:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {demandasFrequentes.map((demanda, i) => (
                    <div
                      key={i}
                      className="p-2.5 rounded-xl bg-white/80 border border-primary/10 flex items-center gap-2.5 shadow-2xs"
                    >
                      <span className="material-symbols-outlined text-secondary text-base">
                        {demanda.icone}
                      </span>
                      <div className="min-w-0">
                        <div className="font-sans font-semibold text-xs text-primary truncate">
                          {demanda.titulo}
                        </div>
                        <div className="font-sans text-[10px] text-neutral-500 truncate">
                          {demanda.descricao}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-surface-container-low/70 border border-primary/10">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {diferenciaisProcesso.map((dif, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-emerald-700 text-base mt-0.5">
                        {dif.icone}
                      </span>
                      <div>
                        <div className="font-sans font-bold text-xs text-primary">
                          {dif.rotulo}
                        </div>
                        <div className="font-sans text-[10px] text-neutral-600 leading-tight mt-0.5">
                          {dif.detalhe}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-0.5">
                {servicoPrincipal.itensDestaque.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-emerald-600 text-sm">
                      check_circle
                    </span>
                    <span className="font-sans text-xs text-neutral-700 font-medium">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-5 border-t border-primary/10 mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
              <span className="font-sans text-xs text-neutral-500 font-medium">
                Laudos conclusivos para escolas, médicos e suporte judicial
              </span>
              <Botao
                variante="primario"
                tamanho="medio"
                onClick={() => aoSolicitarAgendamento(servicoPrincipal)}
              >
                <span className="flex items-center gap-2 text-white">
                  Agendar Avaliação
                  <span className="material-symbols-outlined text-sm">
                    arrow_forward
                  </span>
                </span>
              </Botao>
            </div>
          </motion.div>

          <div className="lg:col-span-5 grid grid-cols-1 gap-5">
            {servicosSecundarios.map((servico, indice) => {
              const estilo =
                estilosCardsSecundarios[indice % estilosCardsSecundarios.length]
              return (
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
                  className={`${estilo.fundo} rounded-3xl p-6 sm:p-7 shadow-md shadow-neutral-900/5 border ${estilo.borda} transition-all duration-300 flex flex-col justify-between group`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div
                        className={`w-11 h-11 rounded-2xl ${estilo.iconeFundo} flex items-center justify-center transition-transform duration-300 group-hover:scale-105 shadow-xs`}
                      >
                        <span className="material-symbols-outlined text-xl">
                          {servico.icone}
                        </span>
                      </div>
                      <span className="font-sans text-xs font-bold text-neutral-400">
                        0{indice + 2}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-serif text-lg sm:text-xl font-bold text-primary">
                        {servico.titulo}
                      </h4>
                      <p
                        className={`font-sans text-[11px] uppercase tracking-wider font-bold ${estilo.destaqueSubtitulo} mb-2`}
                      >
                        {servico.subtitulo}
                      </p>
                      <p className="font-sans text-xs sm:text-sm text-neutral-600 leading-relaxed">
                        {servico.descricao}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-neutral-200/60 flex items-center justify-between">
                    <span className="font-sans text-[11px] text-neutral-500 font-medium">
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
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
