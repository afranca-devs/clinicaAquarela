import React from 'react'
import { motion } from 'framer-motion'
import { Emblema } from '@/componentes/comuns/emblema'
import { Botao } from '@/componentes/comuns/botao'

export interface PropriedadesSecaoSobre {
  conteudo: {
    nomeEmpresa: string
    subtituloEmpresa: string
    registroProfissional: string
    enderecoCompleto: string
    linkMapa: string
    imagemSecundaria?: string
  }
  aoAbrirWhatsapp: () => void
}

export const SecaoSobre: React.FC<PropriedadesSecaoSobre> = ({
  conteudo,
  aoAbrirWhatsapp,
}) => {
  const animacaoEntradaSuave = {
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { type: 'spring', stiffness: 350, damping: 25 },
  }

  const imagemConsultorio =
    conteudo.imagemSecundaria || '/assets/consultorioAcolhedor.jpg'

  return (
    <section
      id="secao-estrutura"
      className="w-full bg-surface-container-low py-20 lg:py-28 border-t border-primary/5"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <motion.div
            {...animacaoEntradaSuave}
            className="lg:col-span-5 flex flex-col gap-4"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-surface-container-highest border border-primary/10">
              <img
                src={imagemConsultorio}
                alt="Consultório Acolhedor da Clínica Aquarela no Méier"
                className="w-full h-[420px] sm:h-[460px] object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="font-sans text-[11px] uppercase tracking-widest text-secondary-fixed font-bold">
                  Espaço Terapêutico & Diagnóstico
                </span>
                <h3 className="font-serif text-2xl font-bold text-white mt-1">
                  {conteudo.nomeEmpresa}
                </h3>
                <p className="font-sans text-xs text-on-primary-container">
                  Ambiente Acolhedor no Méier • {conteudo.registroProfissional}
                </p>
              </div>
            </div>

            <div className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-primary/10">
              <div className="flex items-center gap-3 mb-1.5">
                <span className="material-symbols-outlined text-secondary text-2xl">
                  verified
                </span>
                <span className="font-serif text-base font-bold text-primary">
                  Instrumentos SATEPSI & Rigor Ético
                </span>
              </div>
              <p className="font-sans text-xs text-neutral-600 leading-relaxed">
                Todas as baterias de testagem neuropsicológica e psicológica são
                padronizadas e validadas pelo Conselho Federal de Psicologia,
                assegurando confiabilidade médica e jurídica.
              </p>
            </div>

            <div className="pt-1">
              <Botao
                variante="primario"
                tamanho="grande"
                onClick={aoAbrirWhatsapp}
                className="w-full justify-center shadow-md shadow-primary/20"
              >
                <span className="flex items-center justify-center gap-2">
                  Conhecer o Espaço e Agendar Consulta
                  <span className="material-symbols-outlined text-base">
                    arrow_forward
                  </span>
                </span>
              </Botao>
            </div>
          </motion.div>

          <motion.div
            {...animacaoEntradaSuave}
            className="lg:col-span-7 space-y-6 lg:pl-6"
          >
            <div>
              <Emblema variante="padrao">
                Estrutura & Metodologia Clínica
              </Emblema>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl text-primary font-bold tracking-tight">
              Um ambiente humanizado para escuta atenta e diagnósticos precisos
            </h2>

            <p className="font-sans text-base text-neutral-700 leading-relaxed italic">
              "Acreditamos que toda avaliação neuropsicológica e psicoterapia
              exige um espaço seguro, silencioso e acolhedor, onde cada paciente
              seja compreendido com profundidade e respeito à sua história."
            </p>

            <p className="font-sans text-sm text-neutral-600 leading-relaxed">
              Localizado estrategicamente no Méier, nosso consultório foi
              estruturado para afastar a frieza de ambientes hospitalares. Aqui,
              oferecemos conforto térmico, isolamento acústico adequado para
              testes de atenção e memória, além de atendimento com pontualidade
              rigorosa.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-surface-container-lowest shadow-sm border border-primary/10 flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary text-2xl">
                  psychology
                </span>
                <div>
                  <h5 className="font-serif text-sm font-bold text-primary">
                    Conforto Sensorial e Foco
                  </h5>
                  <p className="font-sans text-xs text-neutral-600 mt-0.5">
                    Ambiente silencioso, ideal para crianças, adolescentes e
                    adultos em avaliação.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-surface-container-lowest shadow-sm border border-primary/10 flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary text-2xl">
                  lock
                </span>
                <div>
                  <h5 className="font-serif text-sm font-bold text-primary">
                    Sigilo & Ética Profissional
                  </h5>
                  <p className="font-sans text-xs text-neutral-600 mt-0.5">
                    Privacidade absoluta em prontuários, entrevistas clínicas e
                    emissão de laudos.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <div className="w-full h-64 rounded-2xl overflow-hidden shadow-md relative border border-primary/10 bg-surface-container-low">
                <iframe
                  title="Localização da Clínica Aquarela no Méier"
                  src="https://maps.google.com/maps?q=Clinica+Aquarela+Meier+Rio+de+Janeiro&hl=pt-BR&z=16&output=embed"
                  className="w-full h-[calc(100%+68px)] -mt-16 border-0 pointer-events-auto"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="absolute bottom-2 left-2 right-2 bg-surface-container-lowest/95 backdrop-blur-md px-3.5 py-2 rounded-xl flex items-center justify-between shadow-md border border-primary/10">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-secondary text-lg">
                      pin_drop
                    </span>
                    <span className="font-sans text-xs font-semibold text-primary truncate max-w-[200px] sm:max-w-xs">
                      {conteudo.enderecoCompleto}
                    </span>
                  </div>
                  <a
                    href={conteudo.linkMapa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans text-xs text-secondary hover:text-primary font-bold whitespace-nowrap ml-2"
                  >
                    Abrir Rota →
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
