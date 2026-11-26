import React, { useRef } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { unificarClasses } from '@/utils/utilitarios'

export interface ItemDock {
  id: string
  rotulo: string
  icone: string
  aoClicar: () => void
  destaque?: boolean
}

export interface PropriedadesDockFlutuante {
  itens: ItemDock[]
  classeNome?: string
}

const CartaoItemDock: React.FC<{
  item: ItemDock
  posicaoMouseX: MotionValue<number>
}> = ({ item, posicaoMouseX }) => {
  const referenciaElemento = useRef<HTMLButtonElement>(null)

  const distancia = useTransform(posicaoMouseX, (valorX: number) => {
    const limites = referenciaElemento.current?.getBoundingClientRect() ?? {
      x: 0,
      width: 0,
    }
    return valorX - limites.x - limites.width / 2
  })

  const larguraSincronizada = useTransform(
    distancia,
    [-150, 0, 150],
    [44, 68, 44]
  )
  const larguraMola = useSpring(larguraSincronizada, {
    mass: 0.1,
    stiffness: 160,
    damping: 14,
  })

  return (
    <motion.button
      ref={referenciaElemento}
      onClick={item.aoClicar}
      aria-label={item.rotulo}
      style={{ width: larguraMola, height: larguraMola }}
      whileTap={{ scale: 0.92 }}
      className={unificarClasses(
        'group relative flex items-center justify-center rounded-2xl transition-colors shadow-lg cursor-pointer focus:outline-none',
        item.destaque
          ? 'bg-[#25D366] text-white hover:bg-[#1ebe57]'
          : 'bg-surface-container-lowest text-primary hover:bg-primary hover:text-white border border-primary/10'
      )}
    >
      {item.id === 'whatsapp' ? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="transition-transform group-hover:scale-110"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
        </svg>
      ) : (
        <span className="material-symbols-outlined text-2xl transition-transform group-hover:scale-110">
          {item.icone}
        </span>
      )}

      <span className="pointer-events-none absolute -top-10 scale-0 group-hover:scale-100 transition-all duration-150 px-2.5 py-1 rounded-lg bg-primary text-white text-[11px] font-sans font-semibold shadow-md whitespace-nowrap">
        {item.rotulo}
      </span>
    </motion.button>
  )
}

export const DockFlutuante: React.FC<PropriedadesDockFlutuante> = ({
  itens,
  classeNome,
}) => {
  const posicaoMouseX = useMotionValue<number>(Infinity)

  return (
    <div
      className={unificarClasses(
        'fixed bottom-6 left-1/2 -translate-x-1/2 z-40 flex items-center justify-center',
        classeNome
      )}
    >
      <motion.nav
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 350, damping: 25 }}
        onMouseMove={(evento: React.MouseEvent) => posicaoMouseX.set(evento.clientX)}
        onMouseLeave={() => posicaoMouseX.set(Infinity)}
        className="flex items-end gap-2.5 p-2.5 rounded-3xl bg-surface/90 backdrop-blur-2xl border border-primary/15 shadow-[0_12px_40px_rgba(20,33,30,0.18)]"
      >
        {itens.map((item) => (
          <CartaoItemDock
            key={item.id}
            item={item}
            posicaoMouseX={posicaoMouseX}
          />
        ))}
      </motion.nav>
    </div>
  )
}

export default DockFlutuante
