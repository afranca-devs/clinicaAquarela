import React from 'react'
import { motion } from 'framer-motion'
import { Emblema } from '@/componentes/comuns/emblema'
import { Botao } from '@/componentes/comuns/botao'
import {
  CarrosselTridimensional,
  type ItemProcedimentoCarrossel,
} from '@/componentes/resultados/carrosselTridimensional'

export interface PropriedadesSecaoServicos {
  procedimentos: ItemProcedimentoCarrossel[]
  aoSolicitarAgendamento: (procedimento: ItemProcedimentoCarrossel) => void
}

export const SecaoServicos: React.FC<PropriedadesSecaoServicos> = ({
  procedimentos,
  aoSolicitarAgendamento,
}) => {
  const animacaoEntradaSuave = {
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { type: 'spring', stiffness: 350, damping: 25 },
  }

  return (
    <section className="w-full py-20 lg:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          {...animacaoEntradaSuave}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6"
        >
          <div className="max-w-2xl">
            <div className="mb-3">
              <Emblema variante="menta">
                Soluções & Especialidades
              </Emblema>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-primary tracking-tight font-bold">
              Excelência técnica e dedicação para o seu{' '}
              <span className="italic font-normal">máximo bem-estar</span>
            </h2>
          </div>
          <p className="font-sans text-sm text-neutral-600 max-w-md leading-relaxed">
            Procedimentos e serviços executados com equipamentos de ponta, metodologias modernas e acompanhamento humanizado do início ao fim.
          </p>
        </motion.div>

        <motion.div {...animacaoEntradaSuave} className="mb-14">
          <CarrosselTridimensional
            itens={procedimentos}
            aoClicarAgendamento={aoSolicitarAgendamento}
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {procedimentos.map((procedimento, indice) => (
            <motion.div
              key={procedimento.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                type: 'spring',
                stiffness: 350,
                damping: 25,
                delay: indice * 0.08,
              }}
              whileHover={{ y: -6 }}
              className="group flex flex-col justify-between bg-surface-container-lowest rounded-3xl p-6 sm:p-7 shadow-sm hover:shadow-xl transition-all duration-300 border border-primary/10 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-secondary-fixed via-secondary to-primary-container opacity-80" />

              <div>
                <div className="w-12 h-12 rounded-2xl bg-surface-container-low flex items-center justify-center text-primary mb-5 group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-2xl">
                    auto_fix_high
                  </span>
                </div>

                <span className="font-sans text-[11px] text-secondary uppercase tracking-widest font-bold">
                  {procedimento.categoria}
                </span>

                <h3 className="font-serif text-xl text-primary font-bold mt-1 mb-3 group-hover:text-secondary transition-colors">
                  {procedimento.titulo}
                </h3>

                <p className="font-sans text-sm text-neutral-600 leading-relaxed mb-5">
                  {procedimento.descricao}
                </p>

                <ul className="space-y-2 mb-6">
                  {procedimento.beneficios.map((beneficio, indiceBeneficio) => (
                    <li
                      key={indiceBeneficio}
                      className="flex items-center gap-2 font-sans text-xs text-neutral-700"
                    >
                      <span className="material-symbols-outlined text-secondary text-sm">
                        check_circle
                      </span>
                      <span>{beneficio}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Botao
                variante="fantasma"
                tamanho="pequeno"
                onClick={() => aoSolicitarAgendamento(procedimento)}
                className="justify-between w-full px-0 hover:bg-transparent text-primary group-hover:text-secondary"
              >
                <span className="font-bold text-xs uppercase tracking-wider">
                  {procedimento.chamadaAcao}
                </span>
                <span className="material-symbols-outlined text-base group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </Botao>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
