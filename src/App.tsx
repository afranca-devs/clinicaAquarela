import React, { useState } from 'react'
import confetti from 'canvas-confetti'
import { conteudoSite } from '@/config/conteudoSite'
import { CabecalhoNavegacao } from '@/componentes/inicio/cabecalhoNavegacao'
import { GradienteRadialHeroi } from '@/componentes/inicio/gradienteRadialHeroi'
import { FaixaDiferenciais } from '@/componentes/inicio/faixaDiferenciais'
import { SecaoServicos } from '@/componentes/servicos/secaoServicos'
import { SecaoResultados } from '@/componentes/resultados/secaoResultados'
import { SecaoDepoimentos } from '@/componentes/depoimentos/secaoDepoimentos'
import { SecaoSobre } from '@/componentes/sobre/secaoSobre'
import { SecaoDuvidas } from '@/componentes/duvidas/secaoDuvidas'
import { SecaoCtaFinal } from '@/componentes/rodape/secaoCtaFinal'
import { Rodape } from '@/componentes/rodape/rodape'
import { DockFlutuante, type ItemDock } from '@/componentes/dock/dockFlutuante'
import { BannerCookiesLgpd } from '@/componentes/legal/bannerCookiesLgpd'
import { ModalPrivacidade } from '@/componentes/legal/modalPrivacidade'

export function App() {
  const [modalPrivacidadeAberto, setModalPrivacidadeAberto] = useState(false)

  const rolarParaSecao = (identificadorSecao: string) => {
    const elementoAlvo = document.getElementById(identificadorSecao)
    if (elementoAlvo) {
      elementoAlvo.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const dispararEfeitoConfete = () => {
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.8 },
      colors: ['#002d28', '#fedeb2', '#5e9e8e', '#ffffff'],
    })
  }

  const abrirConversaWhatsapp = (mensagemOpcional?: string) => {
    dispararEfeitoConfete()
    const linkFinal = mensagemOpcional
      ? `https://wa.me/55${conteudoSite.telefone}?text=${encodeURIComponent(mensagemOpcional)}`
      : conteudoSite.linkWhatsapp
    window.open(linkFinal, '_blank', 'noopener,noreferrer')
  }

  const itensNavegacaoDock: ItemDock[] = [
    {
      id: 'inicio',
      rotulo: 'Início',
      icone: 'home',
      aoClicar: () => rolarParaSecao('secao-inicio'),
    },
    {
      id: 'procedimentos',
      rotulo: 'Serviços',
      icone: 'auto_fix_high',
      aoClicar: () => rolarParaSecao('secao-procedimentos'),
    },
    ...(conteudoSite.exibirAntesDepois
      ? [
          {
            id: 'resultados',
            rotulo: 'Resultados',
            icone: 'compare',
            aoClicar: () => rolarParaSecao('secao-resultados'),
          },
        ]
      : []),
    {
      id: 'sobre',
      rotulo: 'Sobre',
      icone: 'person',
      aoClicar: () => rolarParaSecao('secao-sobre'),
    },
    {
      id: 'duvidas',
      rotulo: 'Dúvidas',
      icone: 'help_outline',
      aoClicar: () => rolarParaSecao('secao-duvidas'),
    },
    {
      id: 'whatsapp',
      rotulo: 'WhatsApp',
      icone: 'chat',
      destaque: true,
      aoClicar: () =>
        abrirConversaWhatsapp(
          `Olá, gostaria de saber mais informações sobre a ${conteudoSite.nomeEmpresa}.`
        ),
    },
  ]

  return (
    <div className="min-h-screen bg-surface font-sans text-on-surface flex flex-col relative selection:bg-primary-fixed selection:text-on-primary-fixed">
      <CabecalhoNavegacao
        aoClicarInicio={() => rolarParaSecao('secao-inicio')}
        aoClicarProcedimentos={() => rolarParaSecao('secao-procedimentos')}
        aoClicarResultados={() => rolarParaSecao('secao-resultados')}
        aoClicarSobre={() => rolarParaSecao('secao-sobre')}
        aoClicarDuvidas={() => rolarParaSecao('secao-duvidas')}
        aoClicarWhatsapp={() => abrirConversaWhatsapp()}
        exibirAntesDepois={conteudoSite.exibirAntesDepois}
      />

      <main className="w-full pt-20 flex-1">
        <div id="secao-inicio">
          <GradienteRadialHeroi
            categoriaBadge={conteudoSite.categoriaHeroi}
            tituloPrincipal={conteudoSite.tituloPrincipalHeroi}
            textoDestaqueTitulo={conteudoSite.textoDestaqueTitulo}
            subtitulo={conteudoSite.subtituloHeroi}
            textoBotaoPrincipal="Agendar Avaliação Personalizada"
            aoClicarBotaoPrincipal={() => abrirConversaWhatsapp()}
            textoBotaoSecundario="Conhecer Serviços"
            aoClicarBotaoSecundario={() => rolarParaSecao('secao-procedimentos')}
            imagemDoutora={conteudoSite.imagemHeroi}
            nomeDoutora={conteudoSite.nomeEmpresa}
            registroProfissional={conteudoSite.registroProfissional}
            quantidadeSorrisos={conteudoSite.metricasAutoridade.pacientesAtendidos}
            notaGoogle={conteudoSite.metricasAutoridade.notaAvaliacao}
            localizacaoCurta={conteudoSite.metricasAutoridade.localizacaoClinica}
          />
        </div>

        <FaixaDiferenciais diferenciais={conteudoSite.diferenciais} />

        <div id="secao-procedimentos">
          <SecaoServicos
            procedimentos={conteudoSite.procedimentos}
            aoSolicitarAgendamento={(procedimento) =>
              abrirConversaWhatsapp(
                `Olá! Gostaria de agendar uma avaliação para o procedimento: ${procedimento.titulo}.`
              )
            }
          />
        </div>

        {conteudoSite.exibirAntesDepois && (
          <div id="secao-resultados">
            <SecaoResultados
              imagemAntes={conteudoSite.imagemAntesDepois.antes}
              imagemDepois={conteudoSite.imagemAntesDepois.depois}
              rotuloAntes={conteudoSite.imagemAntesDepois.rotuloAntes}
              rotuloDepois={conteudoSite.imagemAntesDepois.rotuloDepois}
              aoSolicitarCatalogo={() =>
                abrirConversaWhatsapp(
                  `Olá, gostaria de solicitar o catálogo de casos clínicos da ${conteudoSite.nomeEmpresa}.`
                )
              }
            />
          </div>
        )}

        <SecaoDepoimentos depoimentos={conteudoSite.depoimentos} />

        <div id="secao-sobre">
          <SecaoSobre
            conteudo={conteudoSite}
            aoAbrirWhatsapp={() => abrirConversaWhatsapp()}
          />
        </div>

        <div id="secao-duvidas">
          <SecaoDuvidas perguntas={conteudoSite.perguntasFrequentes} />
        </div>

        <SecaoCtaFinal
          conteudo={conteudoSite}
          aoClicarWhatsapp={() => abrirConversaWhatsapp()}
        />
      </main>

      <Rodape
        conteudo={conteudoSite}
        aoClicarInicio={() => rolarParaSecao('secao-inicio')}
        aoClicarProcedimento={() => rolarParaSecao('secao-procedimentos')}
        aoAbrirPrivacidade={() => setModalPrivacidadeAberto(true)}
      />

      {conteudoSite.exibirDockFlutuante && (
        <DockFlutuante itens={itensNavegacaoDock} />
      )}

      <BannerCookiesLgpd
        aoAbrirPrivacidade={() => setModalPrivacidadeAberto(true)}
      />

      <ModalPrivacidade
        aberto={modalPrivacidadeAberto}
        aoFechar={() => setModalPrivacidadeAberto(false)}
        nomeEmpresa={conteudoSite.nomeEmpresa}
      />
    </div>
  )
}

export default App
