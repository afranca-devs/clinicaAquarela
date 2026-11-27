import React from 'react'
import { motion } from 'framer-motion'
import { LogotipoClinica } from '@/componentes/comuns/logotipoClinica'
import { Botao } from '@/componentes/comuns/botao'

export interface PropriedadesCabecalhoNavegacao {
  aoClicarInicio: () => void
  aoClicarServicos: () => void
  aoClicarEstrutura: () => void
  aoClicarDepoimentos: () => void
  aoClicarDuvidas: () => void
  aoClicarWhatsapp: () => void
}

export const CabecalhoNavegacao: React.FC<PropriedadesCabecalhoNavegacao> = ({
  aoClicarInicio,
  aoClicarServicos,
  aoClicarEstrutura,
  aoClicarDepoimentos,
  aoClicarDuvidas,
  aoClicarWhatsapp,
}) => {
  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 350, damping: 28 }}
      className="fixed top-0 left-0 right-0 w-full z-40 bg-surface/90 backdrop-blur-xl border-b border-primary/10 shadow-[0_1px_12px_rgba(20,66,77,0.04)]"
    >
      <div className="h-20 max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between gap-6">
        <LogotipoClinica
          aoClicar={aoClicarInicio}
          variante="escuro"
          tamanho="cabecalho"
          nomeEmpresa="Clínica Aquarela"
          subtituloEmpresa="Psicologia & Neuropsicologia"
        />

        <nav className="hidden lg:flex items-center gap-8">
          <button
            onClick={aoClicarInicio}
            className="text-sm font-medium text-neutral-600 hover:text-primary transition-colors cursor-pointer"
          >
            Início
          </button>
          <button
            onClick={aoClicarServicos}
            className="text-sm font-medium text-neutral-600 hover:text-primary transition-colors cursor-pointer"
          >
            Especialidades
          </button>
          <button
            onClick={aoClicarEstrutura}
            className="text-sm font-medium text-neutral-600 hover:text-primary transition-colors cursor-pointer"
          >
            Estrutura
          </button>
          <button
            onClick={aoClicarDepoimentos}
            className="text-sm font-medium text-neutral-600 hover:text-primary transition-colors cursor-pointer"
          >
            Relatos
          </button>
          <button
            onClick={aoClicarDuvidas}
            className="text-sm font-medium text-neutral-600 hover:text-primary transition-colors cursor-pointer"
          >
            Dúvidas
          </button>
        </nav>

        <div className="flex items-center gap-4">
          <Botao
            variante="primario"
            tamanho="medio"
            onClick={aoClicarWhatsapp}
          >
            <span className="flex items-center gap-2">
              Agendar Consulta
              <span className="material-symbols-outlined text-sm">chat</span>
            </span>
          </Botao>
        </div>
      </div>
    </motion.header>
  )
}
