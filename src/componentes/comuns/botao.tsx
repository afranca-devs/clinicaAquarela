import React from 'react'
import { motion, type HTMLMotionProps } from 'framer-motion'
import { unificarClasses } from '@/utils/utilitarios'

export type VarianteBotao = 'primario' | 'secundario' | 'contorno' | 'fantasma' | 'ouro'
export type TamanhoBotao = 'pequeno' | 'medio' | 'grande'

export interface PropriedadesBotao extends Omit<HTMLMotionProps<'button'>, 'children'> {
  variante?: VarianteBotao
  tamanho?: TamanhoBotao
  filhos?: React.ReactNode
  children?: React.ReactNode
  rotuloAcessivel?: string
  classeNome?: string
}

export const Botao = React.forwardRef<HTMLButtonElement, PropriedadesBotao>(
  (
    {
      variante = 'primario',
      tamanho = 'medio',
      filhos,
      children,
      rotuloAcessivel,
      classeNome,
      className,
      ...outrasPropriedades
    },
    referencia
  ) => {
    const estilosVariantes: Record<VarianteBotao, string> = {
      primario:
        'bg-primary !text-white font-semibold hover:bg-primary-container shadow-md border border-transparent',
      secundario:
        'bg-white !text-slate-900 font-bold hover:bg-slate-100 shadow-xl border border-slate-200',
      ouro:
        'bg-secondary !text-white font-bold hover:bg-secondary/90 shadow-md border border-secondary/50',
      contorno:
        'bg-transparent !text-primary font-bold hover:bg-primary/5 border-2 border-primary',
      fantasma:
        'bg-transparent !text-primary font-semibold hover:bg-primary/5 border border-transparent',
    }

    const estilosTamanhos: Record<TamanhoBotao, string> = {
      pequeno: 'px-4 py-2 text-xs font-semibold rounded-full',
      medio: 'px-5 py-2.5 text-sm font-semibold rounded-full',
      grande: 'px-7 py-3.5 text-base font-semibold rounded-full',
    }

    const conteudo = filhos ?? children

    return (
      <motion.button
        ref={referencia}
        whileTap={{ scale: 0.97 }}
        whileHover={{ scale: 1.02 }}
        transition={{ type: 'spring', stiffness: 450, damping: 25 }}
        aria-label={rotuloAcessivel}
        className={unificarClasses(
          'inline-flex items-center justify-center gap-2 cursor-pointer transition-colors duration-200 select-none outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
          estilosVariantes[variante],
          estilosTamanhos[tamanho],
          classeNome,
          className
        )}
        {...outrasPropriedades}
      >
        {conteudo}
      </motion.button>
    )
  }
)

Botao.displayName = 'Botao'
