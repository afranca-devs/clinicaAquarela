import React, { useState } from 'react'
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
  const [erroNaImagem, setErroNaImagem] = useState(false)
  const classesTamanho = tamanho === 'cabecalho' ? 'h-11 sm:h-13 w-auto' : 'h-10 w-auto'

  return (
    <div
      onClick={aoClicar}
      className={unificarClasses(
        'inline-flex items-center gap-3 select-none group',
        aoClicar ? 'cursor-pointer' : '',
        classeNome
      )}
    >
      {!erroNaImagem ? (
        <img
          src="/assets/logoClinica.png"
          alt={nomeEmpresa}
          onError={() => setErroNaImagem(true)}
          className={unificarClasses('object-contain', classesTamanho, variante === 'claro' ? 'brightness-0 invert' : '')}
        />
      ) : (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold">
            <span className="material-symbols-outlined text-xl">psychology</span>
          </div>
          <div className="flex flex-col">
            <span className="font-serif font-bold text-lg text-primary leading-tight">
              {nomeEmpresa}
            </span>
            <span className="font-sans text-[10px] tracking-widest uppercase font-semibold text-neutral-500">
              {subtituloEmpresa}
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
