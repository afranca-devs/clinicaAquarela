import React, { useState, useEffect } from 'react'
import { AnimatePresence, motion, type PanInfo } from 'framer-motion'
import { unificarClasses } from '@/utils/utilitarios'
import { Botao } from '@/componentes/comuns/botao'

export interface ItemProcedimentoCarrossel {
  id: string
  titulo: string
  categoria: string
  descricao: string
  beneficios: string[]
  imagem: string
  chamadaAcao: string
}

export interface PropriedadesCarrosselTridimensional {
  itens: ItemProcedimentoCarrossel[]
  aoSelecionarItem?: (item: ItemProcedimentoCarrossel) => void
  aoClicarAgendamento?: (item: ItemProcedimentoCarrossel) => void
  classeNome?: string
}

export const CarrosselTridimensional: React.FC<PropriedadesCarrosselTridimensional> = ({
  itens,
  aoSelecionarItem,
  aoClicarAgendamento,
  classeNome,
}) => {
  const [indiceAtivo, setIndiceAtivo] = useState(0)
  const [itemModal, setItemModal] = useState<ItemProcedimentoCarrossel | null>(null)
  const [emArrasto, setEmArrasto] = useState(false)
  const [ehDispositivoMovel, setEhDispositivoMovel] = useState(false)

  const quantidadeTotal = itens.length
  const larguraCartao = ehDispositivoMovel ? 280 : 340
  const espacamento = ehDispositivoMovel ? 16 : 24
  const passo = larguraCartao + espacamento

  useEffect(() => {
    const verificarDimensoes = () => {
      setEhDispositivoMovel(window.innerWidth < 640)
    }

    verificarDimensoes()
    window.addEventListener('resize', verificarDimensoes)
    return () => window.removeEventListener('resize', verificarDimensoes)
  }, [])

  useEffect(() => {
    if (itemModal) {
      const estiloOriginal = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = estiloOriginal
      }
    }
  }, [itemModal])

  const avancarProximo = () => {
    setIndiceAtivo((indiceAnterior) => (indiceAnterior + 1) % quantidadeTotal)
  }

  const voltarAnterior = () => {
    setIndiceAtivo((indiceAnterior) =>
      indiceAnterior === 0 ? quantidadeTotal - 1 : indiceAnterior - 1
    )
  }

  const selecionarIndice = (novoIndice: number) => {
    setIndiceAtivo(novoIndice)
  }

  const aoConcluirArrasto = (
    _: MouseEvent | TouchEvent | PointerEvent,
    informacoes: PanInfo
  ) => {
    setTimeout(() => setEmArrasto(false), 50)
    const deslocamentoHorizontal = informacoes.offset.x
    const velocidadeHorizontal = informacoes.velocity.x

    if (deslocamentoHorizontal < -40 || velocidadeHorizontal < -250) {
      avancarProximo()
    } else if (deslocamentoHorizontal > 40 || velocidadeHorizontal > 250) {
      voltarAnterior()
    }
  }

  const aoClicarNoCartao = (
    item: ItemProcedimentoCarrossel,
    deslocamentoSlot: number
  ) => {
    if (emArrasto) return
    if (deslocamentoSlot === 0) {
      setItemModal(item)
      aoSelecionarItem?.(item)
    } else if (deslocamentoSlot < 0) {
      voltarAnterior()
    } else {
      avancarProximo()
    }
  }

  useEffect(() => {
    const manipularTeclado = (evento: KeyboardEvent) => {
      if (itemModal) {
        if (evento.key === 'Escape') {
          setItemModal(null)
        }
        return
      }
      if (evento.key === 'ArrowLeft') {
        voltarAnterior()
      } else if (evento.key === 'ArrowRight') {
        avancarProximo()
      }
    }

    window.addEventListener('keydown', manipularTeclado)
    return () => window.removeEventListener('keydown', manipularTeclado)
  }, [itemModal, quantidadeTotal])

  const slotsVisiveis = [-2, -1, 0, 1, 2]

  return (
    <div className={unificarClasses('relative w-full py-4 select-none', classeNome)}>
      <AnimatePresence>
        {itemModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/45 backdrop-blur-2xl"
            onClick={() => setItemModal(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 16 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              onClick={(evento: React.MouseEvent) => evento.stopPropagation()}
              className="relative max-w-lg w-full bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-2xl border border-secondary-fixed/40 overflow-hidden"
            >
              <div className="relative h-56 rounded-2xl overflow-hidden mb-5">
                <img
                  src={itemModal.imagem}
                  alt={itemModal.titulo}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-primary/80 backdrop-blur-md text-white text-xs font-semibold uppercase tracking-wider">
                  {itemModal.categoria}
                </div>
              </div>

              <h3 className="font-serif text-2xl font-bold text-primary mb-2">
                {itemModal.titulo}
              </h3>

              <p className="font-sans text-sm text-on-surface-variant leading-relaxed mb-4">
                {itemModal.descricao}
              </p>

              <ul className="space-y-2 mb-6">
                {itemModal.beneficios.map((beneficio, indice) => (
                  <li
                    key={indice}
                    className="flex items-center gap-2 text-sm text-on-surface"
                  >
                    <span className="material-symbols-outlined text-secondary text-base">
                      check_circle
                    </span>
                    <span>{beneficio}</span>
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between gap-3 pt-2">
                <Botao
                  variante="ouro"
                  tamanho="medio"
                  onClick={() => {
                    aoClicarAgendamento?.(itemModal)
                    setItemModal(null)
                  }}
                  className="w-full"
                >
                  <span>{itemModal.chamadaAcao}</span>
                  <span className="material-symbols-outlined text-base">
                    arrow_forward
                  </span>
                </Botao>

                <Botao
                  variante="contorno"
                  tamanho="medio"
                  onClick={() => setItemModal(null)}
                  rotuloAcessivel="Fechar detalhes"
                >
                  <span className="material-symbols-outlined text-lg">close</span>
                </Botao>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className="relative h-[430px] w-full overflow-hidden flex items-center justify-center"
        style={{
          maskImage:
            'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
        }}
      >
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragStart={() => setEmArrasto(true)}
          onDragEnd={aoConcluirArrasto}
          className="relative w-full max-w-4xl h-full flex items-center justify-center cursor-grab active:cursor-grabbing"
        >
          {slotsVisiveis.map((deslocamentoSlot) => {
            const indiceItem =
              (indiceAtivo + deslocamentoSlot + quantidadeTotal * 2) % quantidadeTotal
            const item = itens[indiceItem]
            const estaAtivo = deslocamentoSlot === 0
            const posicaoX = deslocamentoSlot * passo
            const escala = estaAtivo ? 1 : Math.abs(deslocamentoSlot) === 1 ? 0.93 : 0.85
            const opacidade = estaAtivo ? 1 : Math.abs(deslocamentoSlot) === 1 ? 0.65 : 0
            const ordemZ = 20 - Math.abs(deslocamentoSlot)

            return (
              <motion.div
                key={item.id}
                animate={{
                  x: posicaoX,
                  scale: escala,
                  opacity: opacidade,
                  zIndex: ordemZ,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 400,
                  damping: 35,
                }}
                onClick={() => aoClicarNoCartao(item, deslocamentoSlot)}
                style={{ width: `${larguraCartao}px` }}
                className={unificarClasses(
                  'absolute h-[400px] rounded-3xl p-5 bg-surface-container-lowest border transition-shadow duration-300 flex flex-col justify-between shrink-0 select-none',
                  estaAtivo
                    ? 'border-secondary-fixed/90 shadow-xl ring-2 ring-secondary-fixed/40'
                    : 'border-primary/10 shadow-sm hover:opacity-85 cursor-pointer'
                )}
              >
                <div className="relative h-44 rounded-2xl overflow-hidden mb-3 border border-primary/5">
                  <img
                    src={item.imagem}
                    alt={item.titulo}
                    className="w-full h-full object-cover pointer-events-none"
                  />
                  <span className="absolute top-2.5 left-2.5 px-3 py-1 rounded-full bg-primary/80 backdrop-blur-md text-[11px] text-white font-medium uppercase tracking-wider">
                    {item.categoria}
                  </span>
                </div>

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-serif text-lg font-bold text-primary mb-1 line-clamp-1">
                      {item.titulo}
                    </h4>
                    <p className="font-sans text-xs text-on-surface-variant line-clamp-3 leading-relaxed">
                      {item.descricao}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-surface-container flex items-center justify-between text-xs">
                    <span className="font-semibold text-secondary">
                      {item.chamadaAcao}
                    </span>
                    <span className="material-symbols-outlined text-sm text-secondary">
                      arrow_forward
                    </span>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 max-w-xl mx-auto mt-6 px-4">
        <div className="flex items-center gap-2">
          {itens.map((_, indice) => (
            <button
              key={indice}
              onClick={() => selecionarIndice(indice)}
              aria-label={`Ir para procedimento ${indice + 1}`}
              className={unificarClasses(
                'h-2.5 rounded-full transition-all duration-300 cursor-pointer',
                indice === indiceAtivo
                  ? 'w-8 bg-primary'
                  : 'w-2.5 bg-neutral-300 hover:bg-neutral-400'
              )}
            />
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="font-sans text-xs font-semibold text-neutral-500">
            {String(indiceAtivo + 1).padStart(2, '0')} / {String(quantidadeTotal).padStart(2, '0')}
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={voltarAnterior}
              aria-label="Procedimento anterior"
              className="w-10 h-10 rounded-full border border-primary/20 bg-surface-container-lowest flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all shadow-sm active:scale-95 cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg">arrow_back</span>
            </button>
            <button
              onClick={avancarProximo}
              aria-label="Próximo procedimento"
              className="w-10 h-10 rounded-full border border-primary/20 bg-surface-container-lowest flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all shadow-sm active:scale-95 cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>

      <p className="text-center font-sans text-xs text-neutral-500 mt-4">
        Arraste horizontalmente, utilize as setas ou clique em um procedimento para detalhes completos.
      </p>
    </div>
  )
}

export default CarrosselTridimensional
