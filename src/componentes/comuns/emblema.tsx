import React from 'react'
import { unificarClasses } from '@/utils/utilitarios'

export type VarianteEmblema = 'padrao' | 'menta' | 'ouro' | 'translúcido'

export interface PropriedadesEmblema {
  children?: React.ReactNode
  filhos?: React.ReactNode
  variante?: VarianteEmblema
  icone?: React.ReactNode
  classeNome?: string
}

export const Emblema: React.FC<PropriedadesEmblema> = ({
  children,
  filhos,
  variante = 'padrao',
  icone,
  classeNome,
}) => {
  const estilosVariantes: Record<VarianteEmblema, string> = {
    padrao:
      'bg-surface-container-high text-primary border border-primary/10',
    menta:
      'bg-primary-fixed text-on-primary-fixed border border-primary-fixed-dim/40',
    ouro:
      'bg-secondary-fixed/50 text-secondary-fixed-dim border border-secondary-fixed',
    translúcido:
      'bg-white/15 text-white backdrop-blur-md border border-white/20',
  }

  const conteudo = filhos ?? children

  return (
    <div
      className={unificarClasses(
        'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-label-sm font-semibold tracking-wide uppercase',
        estilosVariantes[variante],
        classeNome
      )}
    >
      {typeof icone === 'string' ? (
        <span className="material-symbols-outlined text-sm">{icone}</span>
      ) : (
        icone
      )}
      <span>{conteudo}</span>
    </div>
  )
}
