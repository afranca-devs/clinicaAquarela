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
  const tamanhoIcone = tamanho === 'cabecalho' ? 'w-10 h-10 text-xl' : 'w-9 h-9 text-lg'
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
          'rounded-xl flex items-center justify-center border transition-transform duration-300 group-hover:scale-105',
          tamanhoIcone,
          variante === 'claro'
            ? 'bg-white/10 border-white/20 text-white'
            : 'bg-primary/10 border-primary/20 text-primary'
        )}
      >
        <span className="material-symbols-outlined text-inherit">psychology</span>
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
