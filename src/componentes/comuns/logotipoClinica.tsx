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
  const corSubtitulo = variante === 'claro' ? 'text-emerald-200' : 'text-neutral-500'
  const tamanhoIcone = tamanho === 'cabecalho' ? 'w-11 h-11' : 'w-9 h-9'
  const tamanhoTitulo = tamanho === 'cabecalho' ? 'text-lg sm:text-xl' : 'text-base sm:text-lg'

  return (
    <div
      onClick={aoClicar}
      className={unificarClasses(
        'inline-flex items-center gap-3 select-none group',
        aoClicar ? 'cursor-pointer' : '',
        classeNome
      )}
    >
      <div
        className={unificarClasses(
          'rounded-2xl flex items-center justify-center p-2 transition-transform duration-300 group-hover:scale-105 shadow-sm',
          tamanhoIcone,
          variante === 'claro'
            ? 'bg-white/15 border border-white/20 text-white'
            : 'bg-gradient-to-br from-primary to-emerald-900 border border-primary/20 text-white'
        )}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-full h-full text-emerald-300"
        >
          <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7z" />
          <circle cx="12" cy="9" r="2.5" />
          <path d="M9 14c1.5-1 4.5-1 6 0" />
        </svg>
      </div>
      <div className="flex flex-col">
        <span
          className={unificarClasses(
            'font-serif font-bold tracking-tight leading-tight',
            tamanhoTitulo,
            corTextoPrincipal
          )}
        >
          {nomeEmpresa}
        </span>
        <span
          className={unificarClasses(
            'font-sans text-[10px] tracking-widest uppercase font-semibold',
            corSubtitulo
          )}
        >
          {subtituloEmpresa}
        </span>
      </div>
    </div>
  )
}
