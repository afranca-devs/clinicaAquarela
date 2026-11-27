import React from 'react'
import { LogotipoClinica } from '@/componentes/comuns/logotipoClinica'

export interface PropriedadesRodape {
  conteudo: {
    nomeEmpresa: string
    subtituloEmpresa: string
    registroProfissional: string
    enderecoCompleto: string
    linkMapa: string
    horarioSemana: string
    horarioSabado: string
    telefoneFormatado: string
    emailContato: string
  }
  aoClicarInicio: () => void
  aoClicarServicos: () => void
  aoAbrirPrivacidade: () => void
}

export const Rodape: React.FC<PropriedadesRodape> = ({
  conteudo,
  aoClicarInicio,
  aoClicarServicos,
  aoAbrirPrivacidade,
}) => {
  return (
    <footer className="w-full bg-surface-container-low text-on-surface py-16 border-t border-primary/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="space-y-4">
            <LogotipoClinica
              aoClicar={aoClicarInicio}
              variante="escuro"
              tamanho="rodape"
              nomeEmpresa={conteudo.nomeEmpresa}
              subtituloEmpresa={conteudo.subtituloEmpresa}
            />
            <p className="font-sans text-xs text-neutral-600 leading-relaxed">
              Avaliação neuropsicológica e psicoterapia com ética, acolhimento e embasamento científico no Rio de Janeiro.
            </p>
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-surface-container text-neutral-600 font-sans text-xs font-semibold">
                {conteudo.registroProfissional}
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-serif text-base font-bold text-primary">Localização</h4>
            <p className="font-sans text-xs text-neutral-600 leading-relaxed">
              {conteudo.enderecoCompleto}
            </p>
            <a
              href={conteudo.linkMapa}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-sans text-xs text-secondary font-bold hover:underline"
            >
              <span className="material-symbols-outlined text-sm">location_on</span>
              Ver rota no Google Maps
            </a>
          </div>

          <div className="space-y-3">
            <h4 className="font-serif text-base font-bold text-primary">Horários</h4>
            <div className="space-y-1 font-sans text-xs text-neutral-600">
              <p>{conteudo.horarioSemana}</p>
              <p>{conteudo.horarioSabado}</p>
            </div>
            <div className="pt-2">
              <span className="font-serif text-xs font-bold text-primary block">Contato</span>
              <p className="font-sans text-xs text-neutral-600">{conteudo.telefoneFormatado}</p>
              <p className="font-sans text-xs text-neutral-600">{conteudo.emailContato}</p>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-serif text-base font-bold text-primary">Navegação</h4>
            <ul className="space-y-2 font-sans text-xs text-neutral-600">
              <li>
                <button onClick={aoClicarInicio} className="hover:text-primary transition-colors cursor-pointer">
                  Início
                </button>
              </li>
              <li>
                <button onClick={aoClicarServicos} className="hover:text-primary transition-colors cursor-pointer">
                  Especialidades
                </button>
              </li>
              <li>
                <button onClick={aoAbrirPrivacidade} className="hover:text-primary transition-colors cursor-pointer">
                  Política de Privacidade & LGPD
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-primary/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-xs text-neutral-500">
          <p>© 2026 {conteudo.nomeEmpresa}. Todos os direitos reservados.</p>
          <p className="flex items-center gap-1">
            Desenvolvido por{' '}
            <span className="font-semibold text-primary">A. França - Devs</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
