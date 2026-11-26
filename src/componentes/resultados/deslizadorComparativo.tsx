import React, { useState, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { unificarClasses } from '@/utils/utilitarios'

export interface PropriedadesDeslizadorComparativo {
  imagemAntes: string
  imagemDepois: string
  rotuloAntes?: string
  rotuloDepois?: string
  classeNome?: string
}

export const DeslizadorComparativo: React.FC<PropriedadesDeslizadorComparativo> = ({
  imagemAntes,
  imagemDepois,
  rotuloAntes = 'Antes',
  rotuloDepois = 'Depois',
  classeNome,
}) => {
  const [posicaoPorcentagem, setPosicaoPorcentagem] = useState(50)
  const containerReferencia = useRef<HTMLDivElement>(null)
  const estaArrastando = useRef(false)

  const atualizarPosicao = useCallback((posicaoX: number) => {
    if (!containerReferencia.current) return
    const retangulo = containerReferencia.current.getBoundingClientRect()
    const deslocamentoX = posicaoX - retangulo.left
    const novaPorcentagem = Math.max(
      0,
      Math.min(100, (deslocamentoX / retangulo.width) * 100)
    )
    setPosicaoPorcentagem(novaPorcentagem)
  }, [])

  const aoPressionarMouse = (evento: React.MouseEvent) => {
    estaArrastando.current = true
    atualizarPosicao(evento.clientX)
  }

  const aoMoverMouse = (evento: React.MouseEvent) => {
    if (!estaArrastando.current) return
    atualizarPosicao(evento.clientX)
  }

  const aoSoltarMouse = () => {
    estaArrastando.current = false
  }

  const aoIniciarToque = (evento: React.TouchEvent) => {
    estaArrastando.current = true
    if (evento.touches.length > 0) {
      atualizarPosicao(evento.touches[0].clientX)
    }
  }

  const aoTocar = (evento: React.TouchEvent) => {
    if (!estaArrastando.current) return
    if (evento.touches.length > 0) {
      atualizarPosicao(evento.touches[0].clientX)
    }
  }

  const aoFinalizarToque = () => {
    estaArrastando.current = false
  }

  return (
    <div className={unificarClasses('relative w-full select-none', classeNome)}>
      <div
        ref={containerReferencia}
        onMouseDown={aoPressionarMouse}
        onMouseMove={aoMoverMouse}
        onMouseUp={aoSoltarMouse}
        onMouseLeave={aoSoltarMouse}
        onTouchStart={aoIniciarToque}
        onTouchMove={aoTocar}
        onTouchEnd={aoFinalizarToque}
        className="relative w-full h-80 sm:h-[420px] rounded-3xl overflow-hidden shadow-2xl cursor-ew-resize border border-primary/10"
      >
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
          <img
            src={imagemDepois}
            alt={rotuloDepois}
            className="w-full h-full object-cover scale-[1.05] -translate-x-[2.5%]"
          />
        </div>

        <div
          className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
          style={{
            clipPath: `inset(0 ${100 - posicaoPorcentagem}% 0 0)`,
            WebkitClipPath: `inset(0 ${100 - posicaoPorcentagem}% 0 0)`,
          }}
        >
          <img
            src={imagemAntes}
            alt={rotuloAntes}
            className="w-full h-full object-cover scale-[1.05] -translate-x-[2.5%]"
          />
        </div>

        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.6)] flex items-center justify-center pointer-events-none -translate-x-1/2 z-20"
          style={{ left: `${posicaoPorcentagem}%` }}
        >
          <motion.div
            whileHover={{ scale: 1.15 }}
            className="w-10 h-10 rounded-full bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center shadow-xl border-2 border-white backdrop-blur-md"
          >
            <span className="material-symbols-outlined text-xl">
              code
            </span>
          </motion.div>
        </div>

        <div className="absolute bottom-4 left-4 px-3 py-1.5 rounded-lg bg-black/60 backdrop-blur-md text-white font-sans text-xs uppercase tracking-wider font-semibold pointer-events-none z-20">
          {rotuloAntes}
        </div>

        <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-lg bg-primary/80 backdrop-blur-md text-white font-sans text-xs uppercase tracking-wider font-semibold pointer-events-none z-20">
          {rotuloDepois}
        </div>
      </div>

      <p className="text-center font-sans text-xs text-neutral-500 mt-3">
        Arraste a barra para comparar o resultado da transformação antes e depois.
      </p>
    </div>
  )
}

export default DeslizadorComparativo
