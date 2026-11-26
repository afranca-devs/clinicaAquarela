export interface TipoDiferencial {
  icone: string
  titulo: string
  descricao: string
}

export interface TipoProcedimento {
  id: string
  titulo: string
  categoria: string
  descricao: string
  beneficios: string[]
  imagem: string
  chamadaAcao: string
}

export interface TipoPerguntaFrequente {
  pergunta: string
  resposta: string
}

export interface TipoDepoimento {
  nome: string
  profissao: string
  estrelas: number
  texto: string
  iniciais: string
}

export interface TipoConteudoSite {
  nomeEmpresa: string
  registroProfissional: string
  nicho: string
  cidade: string
  bairro: string
  enderecoCompleto: string
  edificio?: string
  telefone: string
  telefoneFormatado: string
  emailContato: string
  linkWhatsapp: string
  linkMapa: string
  valorEstimado: number
  horarioSemana: string
  horarioSabado: string
  categoriaHeroi: string
  tituloPrincipalHeroi: string
  textoDestaqueTitulo: string
  subtituloHeroi: string
  imagemHeroi: string
  imagemSobre?: string
  imagemAntesDepois: {
    antes: string
    depois: string
    rotuloAntes?: string
    rotuloDepois?: string
  }
  exibirAntesDepois: boolean
  exibirCarrossel3d: boolean
  exibirDockFlutuante: boolean
  diferenciais: TipoDiferencial[]
  procedimentos: TipoProcedimento[]
  perguntasFrequentes: TipoPerguntaFrequente[]
  depoimentos: TipoDepoimento[]
  metricasAutoridade: {
    pacientesAtendidos: string
    notaAvaliacao: string
    localizacaoClinica: string
  }
}

export const conteudoSite: TipoConteudoSite = {
  nomeEmpresa: 'Clínica Aquarela',
  registroProfissional: 'CRP-05 / Conselho Regional de Psicologia',
  nicho: 'neuropsicologia',
  cidade: 'Rio de Janeiro - RJ',
  bairro: 'Méier',
  enderecoCompleto: 'Rua Dias da Cruz, Méier, Rio de Janeiro - RJ, CEP 20720-012',
  edificio: 'Edifício Comercial Méier',
  telefone: '21966426160',
  telefoneFormatado: '(21) 96642-6160',
  emailContato: 'contato@clinicaaquarela.com.br',
  linkWhatsapp: 'https://wa.me/5521966426160?text=Ol%C3%A1!%20Gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20atendimento%20na%20Cl%C3%ADnica%20Aquarela.',
  linkMapa: 'https://www.google.com/maps/place/?q=place_id:ChIJfYH_R2x9mQARVqg0iJX--H4',
  valorEstimado: 650,
  horarioSemana: 'Segunda a Sexta: 08:00 às 20:00',
  horarioSabado: 'Sábados: 08:00 às 14:00',
  categoriaHeroi: 'Psicologia & Neuropsicologia Clínica • Méier, Rio de Janeiro',
  tituloPrincipalHeroi: 'Compreensão neuropsicológica e',
  textoDestaqueTitulo: 'cuidado acolhedor para cada fase da vida',
  subtituloHeroi: 'Avaliação neuropsicológica minuciosa (TDAH, TEA e aprendizagem) e psicoterapia humanizada para crianças, adolescentes e adultos. Um espaço seguro para desenvolver potenciais no Méier.',
  imagemHeroi: '/assets/clinicaAquarela.jpg',
  imagemSobre: '/assets/clinicaAquarela.jpg',
  imagemAntesDepois: {
    antes: '',
    depois: '',
    rotuloAntes: '',
    rotuloDepois: '',
  },
  exibirAntesDepois: false,
  exibirCarrossel3d: true,
  exibirDockFlutuante: true,
  diferenciais: [
    {
      icone: 'psychology',
      titulo: 'Testes Validados SATEPSI',
      descricao: 'Instrumentos aprovados pelo Conselho Federal de Psicologia para diagnósticos com máxima acurácia.',
    },
    {
      icone: 'family_restroom',
      titulo: 'Atendimento Infantil & Adulto',
      descricao: 'Salas equipadas com ludoterapia para os pequenos e consultórios privativos e confortáveis para adultos.',
    },
    {
      icone: 'clinical_notes',
      titulo: 'Laudos Completos e Detalhados',
      descricao: 'Relatórios claros e conclusivos para suporte escolar, médicos neuropediatras e psiquiatras.',
    },
    {
      icone: 'diversity_1',
      titulo: 'Orientação a Famílias e Escolas',
      descricao: 'Parceria ativa com pais e educadores para orientações práticas no dia a dia.',
    },
  ],
  procedimentos: [
    {
      id: 'avaliacao-neuropsicologica',
      titulo: 'Avaliação Neuropsicológica Completa',
      categoria: 'Diagnóstico & Perfil Cognitivo',
      descricao: 'Investigação profunda de memória, atenção, linguagem e funções executivas para diagnóstico de TDAH, TEA e dificuldades de aprendizagem com laudo técnico.',
      beneficios: [
        'Instrumentos padronizados com rigor científico',
        'Sessão devolutiva explicativa e laudo minucioso',
      ],
      imagem: '/assets/clinicaAquarela.jpg',
      chamadaAcao: 'Consultar Avaliação',
    },
    {
      id: 'psicoterapia-infantil',
      titulo: 'Psicoterapia Infantil & Ludoterapia',
      categoria: 'Desenvolvimento Emocional',
      descricao: 'Atendimento mediado por brincadeiras terapêuticas para manejo de ansiedade, regulação emocional, timidez excessiva e adaptação escolar.',
      beneficios: [
        'Ambiente lúdico planejado para a infância',
        'Encontros periódicos de alinhamento com os pais',
      ],
      imagem: '/assets/clinicaAquarela.jpg',
      chamadaAcao: 'Agendar Horário Infantil',
    },
    {
      id: 'psicoterapia-adolescentes-adultos',
      titulo: 'Psicoterapia para Adolescentes & Adultos',
      categoria: 'Saúde Mental & Bem-Estar',
      descricao: 'Espaço acolhedor e confidencial baseado na Terapia Cognitivo-Comportamental para tratamento de ansiedade, depressão, estresse e transições de vida.',
      beneficios: [
        'Desenvolvimento de estratégias emocionais práticas',
        'Atendimento presencial no Méier ou online seguro',
      ],
      imagem: '/assets/clinicaAquarela.jpg',
      chamadaAcao: 'Iniciar Acompanhamento',
    },
    {
      id: 'reabilitacao-cognitiva',
      titulo: 'Reabilitação Cognitiva & Treino Atencional',
      categoria: 'Estímulo & Autonomia',
      descricao: 'Protocolos personalizados para fortalecer a concentração, organização, planejamento e memória em crianças e adultos.',
      beneficios: [
        'Exercícios estruturados com metas reais',
        'Aumento comprovado da autonomia e foco diário',
      ],
      imagem: '/assets/clinicaAquarela.jpg',
      chamadaAcao: 'Saber Mais',
    },
  ],
  perguntasFrequentes: [
    {
      pergunta: 'Quantas sessões são necessárias para a Avaliação Neuropsicológica?',
      resposta: 'Geralmente entre 6 e 8 sessões, contemplando a entrevista inicial com a família, aplicação de testes especializados, observação clínica e a sessão final de devolutiva com entrega do laudo.',
    },
    {
      pergunta: 'O laudo emitido é aceito por escolas e médicos neuropediatras/psiquiatras?',
      resposta: 'Sim. Nossos laudos são elaborados com rigor metodológico e respaldo ético do CRP e SATEPSI, sendo aceitos por instituições de ensino e profissionais de saúde em todo o Brasil.',
    },
    {
      pergunta: 'Vocês atendem por plano de saúde ou fornecem nota para reembolso?',
      resposta: 'Nosso atendimento é particular e sem pressa. Fornecemos recibos e notas fiscais com todas as especificações exigidas para que você possa solicitar reembolso junto ao seu plano.',
    },
    {
      pergunta: 'A partir de qual idade a criança pode iniciar a avaliação ou terapia?',
      resposta: 'Atendemos crianças a partir da primeira infância, além de adolescentes, adultos e idosos, com abordagem e instrumentos adequados para cada faixa etária.',
    },
  ],
  depoimentos: [
    {
      nome: 'Renata Vasconcellos',
      profissao: 'Mãe de paciente • Méier',
      estrelas: 5,
      texto: 'O processo de avaliação do meu filho foi conduzido com uma delicadeza ímpar. O laudo explicou com clareza os desafios dele na escola e orientou os professores de forma prática. Gratidão eterna pela equipe!',
      iniciais: 'RV',
    },
    {
      nome: 'Felipe Alencar',
      profissao: 'Engenheiro • Rio de Janeiro',
      estrelas: 5,
      texto: 'Procurei a clínica por indicação para psicoterapia e diagnóstico de TDAH adulto. O acolhimento é sensacional, ambiente agradável e profissionais extremamente preparados. Mudou minha rotina de trabalho.',
      iniciais: 'FA',
    },
    {
      nome: 'Beatriz Guimarães',
      profissao: 'Professora • Todos os Santos',
      estrelas: 5,
      texto: 'Consultório muito acolhedor, pontual e profissionais humanizadas. Me senti ouvida desde a primeira conversa no WhatsApp até as sessões presenciais. Recomendo de olhos fechados.',
      iniciais: 'BG',
    },
  ],
  metricasAutoridade: {
    pacientesAtendidos: '+1.200',
    notaAvaliacao: '5.0',
    localizacaoClinica: 'Méier • Rua Dias da Cruz',
  },
}
