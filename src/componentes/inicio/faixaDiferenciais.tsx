import React from 'react'
import { motion } from 'framer-motion'

export interface ItemDiferencial {
  icone: string
  titulo: string
}

export interface PropriedadesFaixaDiferenciais {
  diferenciais: ItemDiferencial[]
}

export const FaixaDiferenciais: React.FC<PropriedadesFaixaDiferenciais> = ({
  diferenciais,
}) => {
  return (
    <section className="w-full bg-surface-container-low py-4 overflow-hidden relative border-y border-primary/5">
      <div className="absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-surface-container-low to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-surface-container-low to-transparent pointer-events-none" />
      <motion.div
        animate={{ x: [0, -1000] }}
        transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
        className="flex gap-10 items-center whitespace-nowrap"
      >
        {Array.from({ length: 4 }).flatMap((_, indiceGrupo) =>
          diferenciais.map((diferencial, indiceItem) => (
            <div
              key={`${indiceGrupo}-${indiceItem}`}
              className="flex items-center gap-3 text-neutral-600 font-sans text-xs uppercase tracking-wider font-semibold"
            >
              <span className="material-symbols-outlined text-secondary text-base">
                {diferencial.icone}
              </span>
              <span>{diferencial.titulo}</span>
              <span className="text-neutral-400 font-serif">•</span>
            </div>
          ))
        )}
      </motion.div>
    </section>
  )
}
