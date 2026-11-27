import React from 'react'
import { unificarClasses } from '@/utils/utilitarios'

export interface PropriedadesLogotipoClinica {
  aoClicar?: () => void
  variante?: 'escuro' | 'claro'
  tamanho?: 'cabecalho' | 'rodape'
  classeNome?: string
  nomeEmpresa?: string
  subtituloEmpresa?: string
}

export const LogotipoClinica: React.FC<PropriedadesLogotipoClinica> = ({
  aoClicar,
  variante = 'escuro',
  tamanho = 'cabecalho',
  classeNome,
  nomeEmpresa = 'Clínica Aquarela',
  subtituloEmpresa = 'Psicologia & Neuropsicologia',
}) => {
  const corTextoPrincipal = variante === 'claro' ? 'text-white' : 'text-primary'
  const corSubtitulo = variante === 'claro' ? 'text-emerald-200' : 'text-secondary'
  const tamanhoEmblema = tamanho === 'cabecalho' ? 'w-12 h-12 sm:w-14 sm:h-14' : 'w-10 h-10'
  const tamanhoTitulo = tamanho === 'cabecalho' ? 'text-xl sm:text-2xl font-bold' : 'text-base sm:text-lg font-bold'
  const tamanhoSubtitulo = tamanho === 'cabecalho' ? 'text-[10px] sm:text-[11.5px] tracking-[0.22em]' : 'text-[9px] tracking-[0.18em]'

  return (
    <div
      onClick={aoClicar}
      className={unificarClasses(
        'inline-flex items-center gap-3.5 select-none group',
        aoClicar ? 'cursor-pointer' : '',
        classeNome
      )}
    >
      <div
        className={unificarClasses(
          'rounded-full flex items-center justify-center p-2.5 shadow-sm transition-transform duration-300 group-hover:scale-105 shrink-0',
          tamanhoEmblema,
          variante === 'claro'
            ? 'bg-white/15 border border-white/20 text-white'
            : 'bg-gradient-to-br from-primary via-primary-container to-emerald-950 border border-primary/20 text-white shadow-primary/10'
        )}
      >
        <svg
          viewBox="0 0 100 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-full h-full text-emerald-200"
        >
          <circle cx="50" cy="50" r="44" strokeWidth="4" className="opacity-40" />
          <path d="M50 18v64" strokeWidth="7" />
          <path d="M28 36c0 22 22 26 22 26s22-4 22-26" strokeWidth="7" />
          <circle cx="50" cy="18" r="5" fill="currentColor" />
        </svg>
      </div>

      <div className="flex flex-col justify-center">
        <span
          className={unificarClasses(
            'font-serif tracking-tight leading-none',
            tamanhoTitulo,
            corTextoPrincipal
          )}
        >
          {nomeEmpresa}
        </span>
        <span
          className={unificarClasses(
            'font-sans uppercase font-bold mt-1.5 leading-none',
            tamanhoSubtitulo,
            corSubtitulo
          )}
        >
          {subtituloEmpresa}
        </span>
      </div>
    </div>
  )
}
