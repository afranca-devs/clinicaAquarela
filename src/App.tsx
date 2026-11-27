import React, { useState } from 'react'
import { CabecalhoNavegacao } from '@/componentes/inicio/cabecalhoNavegacao'
import { HeroiVelaris } from '@/componentes/inicio/heroiVelaris'
import { SecaoBentoServicos, ItemServicoBento } from '@/componentes/servicos/secaoBentoServicos'
import { SecaoSobre } from '@/componentes/sobre/secaoSobre'
import { SecaoDepoimentosExpansiveis } from '@/componentes/depoimentos/secaoDepoimentosExpansiveis'
import { SecaoFaqAcordeon } from '@/componentes/duvidas/secaoFaqAcordeon'
import { Rodape } from '@/componentes/rodape/rodape'
import { DockFlutuante } from '@/componentes/dock/dockFlutuante'
import { BannerCookiesLgpd } from '@/componentes/legal/bannerCookiesLgpd'
import { ModalPrivacidade } from '@/componentes/legal/modalPrivacidade'
import {
  conteudoClinicaAquarela,
  servicosBento,
  depoimentosExpansiveis,
  perguntasFaq,
} from '@/config/conteudoSite'

export const App: React.FC = () => {
  const [modalPrivacidadeAberto, setModalPrivacidadeAberto] = useState(false)

  const rolarPara = (idElemento: string) => {
    const el = document.getElementById(idElemento)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const abrirWhatsapp = (mensagemOpcional?: string) => {
    const texto = mensagemOpcional
      ? encodeURIComponent(mensagemOpcional)
      : encodeURIComponent(
          'Olá! Gostaria de informações sobre agendamento na Clínica Aquarela.'
        )
    window.open(`https://wa.me/5521966426160?text=${texto}`, '_blank')
  }

  const tratarAgendamentoServico = (servico: ItemServicoBento) => {
    abrirWhatsapp(
      `Olá! Tenho interesse no serviço de ${servico.titulo} na Clínica Aquarela. Como funciona o agendamento?`
    )
  }

  const itensDock = [
    {
      id: 'whatsapp',
      rotulo: 'WhatsApp',
      icone: 'chat',
      aoClicar: () => abrirWhatsapp(),
      destaque: true,
    },
    {
      id: 'mapa',
      rotulo: 'Localização',
      icone: 'location_on',
      aoClicar: () =>
        window.open(conteudoClinicaAquarela.linkMapa, '_blank'),
    },
    {
      id: 'telefone',
      rotulo: 'Ligar',
      icone: 'call',
      aoClicar: () =>
        window.open(`tel:${conteudoClinicaAquarela.telefone}`, '_self'),
    },
  ]

  return (
    <div className="min-h-screen bg-surface font-sans text-on-surface antialiased selection:bg-primary-fixed selection:text-on-primary-fixed overflow-x-hidden">
      <CabecalhoNavegacao
        aoClicarInicio={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aoClicarServicos={() => rolarPara('secao-servicos')}
        aoClicarEstrutura={() => rolarPara('secao-estrutura')}
        aoClicarDepoimentos={() => rolarPara('secao-depoimentos')}
        aoClicarDuvidas={() => rolarPara('secao-duvidas')}
        aoClicarWhatsapp={() => abrirWhatsapp()}
      />

      <main>
        <HeroiVelaris
          conteudo={conteudoClinicaAquarela}
          aoClicarAgendamento={() => abrirWhatsapp()}
          aoClicarServicos={() => rolarPara('secao-servicos')}
        />

        <SecaoBentoServicos
          servicos={servicosBento}
          aoSolicitarAgendamento={tratarAgendamentoServico}
        />

        <SecaoSobre
          conteudo={conteudoClinicaAquarela}
          aoAbrirWhatsapp={() => abrirWhatsapp()}
        />

        <SecaoDepoimentosExpansiveis depoimentos={depoimentosExpansiveis} />

        <SecaoFaqAcordeon
          perguntas={perguntasFaq}
          aoClicarContato={() => abrirWhatsapp()}
        />
      </main>

      <Rodape
        conteudo={conteudoClinicaAquarela}
        aoClicarInicio={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aoClicarServicos={() => rolarPara('secao-servicos')}
        aoAbrirPrivacidade={() => setModalPrivacidadeAberto(true)}
      />

      <DockFlutuante itens={itensDock} />

      <BannerCookiesLgpd
        aoAbrirPrivacidade={() => setModalPrivacidadeAberto(true)}
      />

      <ModalPrivacidade
        aberto={modalPrivacidadeAberto}
        aoFechar={() => setModalPrivacidadeAberto(false)}
        nomeEmpresa={conteudoClinicaAquarela.nomeEmpresa}
      />
    </div>
  )
}

export default App
