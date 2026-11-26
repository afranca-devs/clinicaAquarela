import React from 'react'
import { motion } from 'framer-motion'
import { LogotipoClinica } from '@/componentes/comuns/logotipoClinica'
import { Botao } from '@/componentes/comuns/botao'

export interface PropriedadesCabecalhoNavegacao {
  aoClicarInicio: () => void
  aoClicarProcedimentos: () => void
  aoClicarResultados: () => void
  aoClicarSobre: () => void
  aoClicarDuvidas: () => void
  aoClicarWhatsapp: () => void
  exibirAntesDepois?: boolean
}

export const CabecalhoNavegacao: React.FC<PropriedadesCabecalhoNavegacao> = ({
  aoClicarInicio,
  aoClicarProcedimentos,
  aoClicarResultados,
  aoClicarSobre,
  aoClicarDuvidas,
  aoClicarWhatsapp,
  exibirAntesDepois = true,
}) => {
  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 350, damping: 28 }}
      className="fixed top-0 left-0 right-0 w-full z-40 bg-surface/90 backdrop-blur-xl border-b border-primary/10 shadow-[0_1px_12px_rgba(0,45,40,0.04)]"
    >
      <div className="h-20 max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between gap-6">
        <LogotipoClinica
          aoClicar={aoClicarInicio}
          variante="escuro"
          tamanho="cabecalho"
        />

        <nav className="hidden lg:flex items-center gap-8">
          <button
            onClick={aoClicarInicio}
            className="text-sm font-medium text-neutral-600 hover:text-primary transition-colors cursor-pointer"
          >
            Início
          </button>
          <button
            onClick={aoClicarProcedimentos}
            className="text-sm font-medium text-neutral-600 hover:text-primary transition-colors cursor-pointer"
          >
            Serviços
          </button>
          {exibirAntesDepois && (
            <button
              onClick={aoClicarResultados}
              className="text-sm font-medium text-neutral-600 hover:text-primary transition-colors cursor-pointer"
            >
              Resultados
            </button>
          )}
          <button
            onClick={aoClicarSobre}
            className="text-sm font-medium text-neutral-600 hover:text-primary transition-colors cursor-pointer"
          >
            Sobre
          </button>
          <button
            onClick={aoClicarDuvidas}
            className="text-sm font-medium text-neutral-600 hover:text-primary transition-colors cursor-pointer"
          >
            Dúvidas
          </button>
        </nav>

        <div className="flex items-center gap-3">
          <Botao
            variante="primario"
            tamanho="pequeno"
            onClick={aoClicarWhatsapp}
            rotuloAcessivel="Agendar Consulta pelo WhatsApp"
            className="hidden sm:inline-flex text-white font-semibold"
          >
            <span className="text-white font-semibold">Agendar Horário</span>
            <span className="material-symbols-outlined text-sm text-white">
              arrow_forward
            </span>
          </Botao>

          <button
            onClick={aoClicarSobre}
            aria-label="Sobre a Empresa"
            className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center cursor-pointer shadow-md hover:bg-primary-container transition-colors"
          >
            <span className="material-symbols-outlined text-lg">person</span>
          </button>
        </div>
      </div>
    </motion.header>
  )
}
