import { ItemServicoBento } from '@/componentes/servicos/secaoBentoServicos'
import { ItemDepoimentoExpansivel } from '@/componentes/depoimentos/secaoDepoimentosExpansiveis'
import { ItemFaq } from '@/componentes/duvidas/secaoFaqAcordeon'

export const servicosBento: ItemServicoBento[] = [
  {
    id: 'avaliacao-neuropsicologica',
    titulo: 'Avaliação Neuropsicológica Completa',
    subtitulo: 'Diagnóstico e Mapeamento de Funções Cognitivas',
    descricao:
      'Investigação aprofundada de atenção, memória, funções executivas e linguagem através de instrumentos validados pelo SATEPSI. Laudos conclusivos fundamentais para suporte clínico, pedagógico e médico.',
    icone: 'psychology',
    destaquePrincipal: true,
    itensDestaque: [
      'Investigação de TDAH e TEA em crianças e adultos',
      'Dificuldades de aprendizagem e leitura/escrita',
      'Laudos aceitos por neurologistas e escolas',
      'Devolutiva detalhada com orientações práticas',
    ],
  },
  {
    id: 'psicoterapia-infantil',
    titulo: 'Psicoterapia Infantil & Ludoterapia',
    subtitulo: 'Acolhimento Lúdico e Desenvolvimento Emocional',
    descricao:
      'Espaço seguro onde a criança expressa emoções, medos e angústias através do brincar estruturado, desenvolvendo regulação emocional e habilidades sociais.',
    icone: 'child_care',
    itensDestaque: [
      'Manejo de ansiedade e birras frequentes',
      'Adaptação escolar e suporte comportamental',
      'Orientação parental contínua aos responsáveis',
    ],
  },
  {
    id: 'psicoterapia-adultos',
    titulo: 'Psicoterapia para Jovens e Adultos',
    subtitulo: 'Autoconhecimento e Saúde Mental',
    descricao:
      'Acompanhamento psicoterapêutico baseado em evidências para lidar com ansiedade, sintomas depressivos, estresse profissional e transições de vida.',
    icone: 'sentiment_satisfied_alt',
    itensDestaque: [
      'Tratamento de ansiedade e crises de pânico',
      'Burnout, estresse e sobrecarga cotidiana',
      'Desenvolvimento de autonomia e autoestima',
    ],
  },
  {
    id: 'reabilitacao-cognitiva',
    titulo: 'Reabilitação Cognitiva & Treino Atencional',
    subtitulo: 'Otimização de Funções Executivas e Memória',
    descricao:
      'Programas estruturados de intervenção para compensar déficits de memória, atenção e planejamento em crianças, adultos e idosos.',
    icone: 'neurology',
    itensDestaque: [
      'Estratégias compensatórias para o dia a dia',
      'Treino de foco, concentração e organização',
      'Estímulo neurocognitivo para longevidade ativa',
    ],
  },
]

export const depoimentosExpansiveis: ItemDepoimentoExpansivel[] = [
  {
    id: 'depoimento-1',
    iniciais: 'MC',
    autor: 'Mariana C.',
    perfil: 'Mãe de paciente avaliado para TDAH • Méier',
    relatoResumido:
      'A avaliação neuropsicológica trouxe uma luz que nossa família precisava há anos. O laudo foi extremamente detalhado e acolhedor.',
    relatoCompleto:
      'Estávamos com muitas queixas da escola sobre falta de foco do meu filho. A equipe da Clínica Aquarela nos atendeu com uma paciência e profissionalismo admiráveis. O laudo explicou com clareza cada teste e as orientações para a escola transformaram a rotina dele em sala de aula.',
    estrelas: 5,
    data: 'Avaliação confirmada via Google Maps',
  },
  {
    id: 'depoimento-2',
    iniciais: 'RS',
    autor: 'Rodrigo S.',
    perfil: 'Paciente de Psicoterapia • Rio de Janeiro',
    relatoResumido:
      'Ambiente impecável no Méier, pontualidade britânica e profissionais com escuta humana de verdade.',
    relatoCompleto:
      'Comecei a terapia para tratar crises de ansiedade que estavam afetando meu trabalho. Desde a primeira sessão senti um acolhimento genuíno e sem julgamentos. O consultório é super aconchegante e a localização na Dias da Cruz facilita muito.',
    estrelas: 5,
    data: 'Avaliação confirmada via Google Maps',
  },
  {
    id: 'depoimento-3',
    iniciais: 'AL',
    autor: 'Ana Lúcia M.',
    perfil: 'Filha de paciente em Reabilitação Cognitiva • Méier',
    relatoResumido:
      'O cuidado e o respeito com minha mãe idosa superaram qualquer expectativa. Recomendo de olhos fechados.',
    relatoCompleto:
      'Precisávamos de um acompanhamento para a memória da minha mãe. A atenção da neuropsicóloga com cada detalhe, a gentileza na aplicação dos testes e os exercícios propostos devolveram a segurança e a alegria da minha mãe no dia a dia.',
    estrelas: 5,
    data: 'Avaliação confirmada via Google Maps',
  },
]

export const perguntasFaq: ItemFaq[] = [
  {
    id: 'faq-1',
    pergunta: 'O que é e quando é indicada a Avaliação Neuropsicológica?',
    resposta:
      'É um exame aprofundado que investiga o funcionamento cerebral através de baterias de testes validados pelo SATEPSI. É indicada quando há suspeita de TDAH, TEA, dificuldades escolares, falhas de memória, alterações de humor ou após lesões neurológicas.',
  },
  {
    id: 'faq-2',
    pergunta: 'O laudo emitido é aceito por escolas e médicos neurologistas/psiquiatras?',
    resposta:
      'Sim, integralmente. Nossos laudos seguem todas as diretrizes técnicas do Conselho Federal de Psicologia (CFP), contendo dados quantitativos, qualitativos e recomendações específicas aceitas por escolas e profissionais de medicina em todo o Brasil.',
  },
  {
    id: 'faq-3',
    pergunta: 'Quantas sessões são necessárias para concluir a avaliação?',
    resposta:
      'O processo avaliativo costuma durar entre 5 e 8 sessões, incluindo a entrevista inicial (anamnese), a aplicação presencial dos instrumentos de testagem e a sessão final de devolutiva com entrega e explicação detalhada do laudo.',
  },
  {
    id: 'faq-4',
    pergunta: 'A clínica atende por planos de saúde?',
    resposta:
      'Realizamos atendimentos na modalidade particular e emitimos recibos e notas fiscais completos com CRP para que você solicite o reembolso junto ao seu plano de saúde.',
  },
  {
    id: 'faq-5',
    pergunta: 'Onde fica localizada a Clínica Aquarela no Rio de Janeiro?',
    resposta:
      'Estamos localizados no coração do Méier, na Rua Dias da Cruz, com fácil acesso a transporte público, estações de trem, estacionamentos e centros comerciais da Zona Norte.',
  },
]

export const conteudoClinicaAquarela = {
  nomeEmpresa: 'Clínica Aquarela',
  subtituloEmpresa: 'Psicologia & Neuropsicologia',
  registroProfissional: 'CRP-05 / Conselho Regional de Psicologia',
  cidade: 'Rio de Janeiro',
  bairro: 'Méier',
  enderecoCompleto: 'Rua Dias da Cruz, Méier, Rio de Janeiro - RJ, CEP 20720-012',
  telefone: '21966426160',
  telefoneFormatado: '(21) 96642-6160',
  emailContato: 'contato@clinicaaquarela.com.br',
  linkWhatsapp: 'https://wa.me/5521966426160?text=Ol%C3%A1!%20Gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20agendamento%20na%20Cl%C3%ADnica%20Aquarela.',
  linkMapa: 'https://maps.google.com/?q=Clinica+Aquarela+Meier+Rio+de+Janeiro',
  horarioSemana: 'Segunda a Sexta: 08:00 às 20:00',
  horarioSabado: 'Sábados: 08:00 às 14:00',

  seloHeroi: 'PSICOLOGIA & NEUROPSICOLOGIA • MÉIER, RIO DE JANEIRO',
  tituloHeroiPrincipal: 'Compreensão neuropsicológica e cuidado acolhedor para',
  tituloHeroiDestaque: 'cada fase da vida.',
  subtituloHeroi:
    'Avaliação neuropsicológica com instrumentos oficiais do SATEPSI e psicoterapia humanizada para crianças, jovens e adultos no Méier, Rio de Janeiro.',
  botaoAgendamentoHeroi: 'Agendar Avaliação pelo WhatsApp',
  botaoSecundarioHeroi: 'Conhecer Especialidades',

  indicador1Valor: '+1.200',
  indicador1Rotulo: 'Famílias e Pacientes Atendidos',
  indicador2Valor: '5.0 ★',
  indicador2Rotulo: 'Avaliação no Google Maps',
  indicador3Valor: 'SATEPSI',
  indicador3Rotulo: 'Testes Oficiais e Validados',

  imagemHeroi: '/assets/clinicaAquarela.jpg',
  imagemSecundaria: '/assets/consultorioAcolhedor.jpg',
  diferencialHeroi1: 'Laudos técnicos aceitos por escolas e médicos',
  diferencialHeroi2: 'Atendimento presencial no Méier com total sigilo',
}
