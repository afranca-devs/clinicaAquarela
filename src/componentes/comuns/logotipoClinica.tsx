import React, { useState } from 'react'
import { unificarClasses } from '@/utils/utilitarios'

export interface PropriedadesLogotipoClinica {
  aoClicar?: () => void
  variante?: 'escuro' | 'claro'
  tamanho?: 'cabecalho' | 'rodape'
  classeNome?: string
  caminhoLogo?: string
  nomeEmpresa?: string
  subtituloEmpresa?: string
}

export const LogotipoClinica: React.FC<PropriedadesLogotipoClinica> = ({
  aoClicar,
  variante = 'escuro',
  tamanho = 'cabecalho',
  classeNome,
  caminhoLogo = '/assets/logoClinica.png',
  nomeEmpresa = 'Dra. Jéssica Morais',
  subtituloEmpresa = 'Odontologia Estética',
}) => {
  const [erroNaImagem, setErroNaImagem] = useState(false)

  const classesTamanho =
    tamanho === 'cabecalho'
      ? 'h-12 sm:h-14 md:h-16 w-auto max-h-[64px]'
      : 'h-10 sm:h-12 w-auto'

  const corTextoPrincipal = variante === 'claro' ? 'text-white' : 'text-primary'
  const corSubtitulo = variante === 'claro' ? 'text-secondary-fixed' : 'text-secondary'

  return (
    <div
      onClick={aoClicar}
      className={unificarClasses(
        'inline-flex items-center select-none',
        aoClicar ? 'cursor-pointer' : '',
        classeNome
      )}
    >
      {!erroNaImagem ? (
        <img
          src={caminhoLogo}
          alt={nomeEmpresa}
          onError={() => setErroNaImagem(true)}
          className={unificarClasses('object-contain', classesTamanho)}
        />
      ) : (
        <div className="flex flex-col">
          <span
            className={unificarClasses(
              'font-serif font-bold text-lg sm:text-xl tracking-tight',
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
      )}
    </div>
  )
}
