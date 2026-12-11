import { FICHA_RELATORIO_DIARIO } from './relatorio-diario.js'
import { FICHA_DATABRICKS } from './databricks.js'
import { FICHA_CERTIFICADOR } from './certificador.js'
import { FICHA_MCP_BITRIX24 } from './mcp-bitrix24.js'
import { FICHA_DATAFAST } from './datafast.js'

/* Catálogo de sistemas. Os grupos funcionais ficam em groups.js. */

/* Estados possiveis de um sistema (`state`) e o rotulo que aparece no cartao,
   na ficha e no selo; a cor vem da classe `.estado--<state>` em tokens.css. */
export const ESTADOS = {
  producao: 'EM PRODUÇÃO',
  entregue: 'ENTREGUE',
  avancado: 'AVANÇADO',
  testes: 'EM TESTES',
  desenvolvimento: 'EM DESENVOLVIMENTO',
  planejamento: 'EM PLANEJAMENTO',
}


/* Ficha no formato fixo (vale para todos os sistemas conforme forem migrando):
     subtitulo, tagline?, resumo, categoria, tipo
                                -> versao curta, sempre visivel
     visaoGeral, problema, funcoes[], casos?, evolucao?, ecossistema, fluxo?,
     monitoramento?, seguranca?, integracoes[], tecnologia?, statusDetalhe, papel
                                -> ficha completa, ao expandir, nesta ordem
   Campos com ? sao opcionais; blocos sem conteudo nao aparecem. Textos longos
   podem ser uma string ou uma lista de paragrafos.
   funcoesTitulo? / segurancaTitulo?: trocam o titulo padrao do bloco.
   casos?: um grupo ou lista de grupos { titulo, texto?, numerado?, pendente?,
     itens: [{ nome, descricao, itens?, via?, proprio? }] }; pendente sai
     tracejado (o que ainda nao existe)
     -- ex.: tipos de erro (UniNotas), areas do produto (Campuzz). via nomeia o
     sistema da UniFast que entrega aquela area; proprio marca o que o proprio
     sistema faz.
   fonte?: de onde veio o conteudo, quando nao foi do repositorio.
   evolucao?: { texto, itens[] } -- para onde o produto vai.
   fluxo?: um fluxo { etapas[], texto? } ou lista deles com { rotulo,
     planejado? }; o planejado aparece tracejado, como no esquema.
   integracoes[]: { sistema, descricao?, nota?, converge? } -- converge: true
   desenha "sistema -> este" (quem esta migrando para ele).
   proximosPassos?: string ou lista; vem logo depois do estagio atual.
   `checkpoint: 'dd/mm/aaaa'` no sistema: data da ultima atualizacao de status
   daquele sistema; o estagio da ficha diz "ATUALIZADO EM <data>". */
export const NUCLEO = {
  id: 'u0',
  code: 'U0',
  name: 'ACCOUNTZZ',
  sub: 'IDENTIDADE & SEGURANÇA',
  icon: 'cadeado',
  /* MVP rodando. V2: prototipação feita, desenvolvimento iniciado (27/11);
     prazo no 1º trimestre de 2027, com meta em 31/01/2027. */
  status: 'MVP RODANDO · V2 ATÉ 31/01/2027',
  state: 'producao',
  checkpoint: '27/11/2026',
  /* Estado técnico da conexão, separado do papel transversal no ecossistema. */
  conectado: false,
  box: { x: 615, y: 794, w: 211, h: 210 },
  ficha: {
    subtitulo: 'UniFast IAM · Identity & Access Management',
    resumo:
      'Identidade única para todo o ecossistema UniFast. Centraliza autenticação, ' +
      'usuários, organizações e permissões, simplificando o controle de acesso ' +
      'entre os sistemas da empresa.',
    categoria: 'Identidade & Segurança',
    tipo: 'Serviço central',

    visaoGeral:
      'O Accountzz (Órbita UniFast) é o serviço central de identidade e acesso do ecossistema ' +
      'UniFast. Ele foi projetado para unificar autenticação, usuários, vínculos ' +
      'organizacionais e permissões entre os diferentes sistemas da empresa.',
    problema:
      'Os produtos da UniFast foram desenvolvidos em momentos diferentes e passaram ' +
      'a usar mecanismos distintos de autenticação, bancos de usuários e modelos de ' +
      'permissão. Isso gera contas duplicadas, dificulta o gerenciamento de acessos ' +
      'e complica admissão, alteração de permissões e desligamento. O Accountzz ' +
      'surge para centralizar essa gestão.',
    funcoes: [
      'Mantém uma identidade global para cada pessoa',
      'Centraliza autenticação e controle de acesso',
      'Gerencia vínculos entre usuários e organizações',
      'Controla o ciclo de vida das contas',
      'Registra as aplicações do ecossistema UniFast',
      'Centraliza capabilities e permissões publicadas pelos sistemas',
      'Registra concessões e alterações de acesso',
      'Possibilita auditoria centralizada de identidade e permissões',
    ],
    ecossistema:
      'É a camada central de identidade da UniFast. Os demais sistemas continuam ' +
      'donos das próprias regras de negócio; o Accountzz informa quem é o usuário, ' +
      'a qual organização pertence e quais capacidades tem naquele contexto.',
    integracoes: [
      { sistema: 'Metriczz', nota: 'próxima conexão', converge: true },
      { sistema: 'UniNotas', nota: 'próxima conexão', converge: true },
      { sistema: 'Gateway UniFast', converge: true },
      { sistema: 'LeadsHug', converge: true },
      {
        sistema: 'Backoffice UniFast',
        nota: 'futuro',
        converge: true,
        descricao: 'Hoje é o FastHub Front; vai se tornar o backoffice da UniFast.',
      },
    ],
    statusDetalhe: [
      'O MVP está rodando, com a API funcionando e a documentação pronta para uso. ' +
        'Nenhum sistema está conectado a ele ainda.',
      'A v2 já passou pela prototipação e está em desenvolvimento (atualização do ' +
        'time de 27/11/2026). O prazo é o 1º trimestre de 2027, com meta em 31/01/2027.',
    ],
    proximosPassos: [
      'Entregar a v2 até 31/01/2027 (1º trimestre de 2027)',
      'Conectar o UniNotas e o Metriczz (login pelo Accountzz)',
    ],
    papel: 'Serviço central de autenticação e autorização da UniFast.',
  },
}

export const SISTEMAS = [
  {
    id: 'u1',
    code: 'U1',
    name: 'METRICZZ',
    sub: 'ANALYTICS & BI',
    icon: 'grafico',
    /* Primeira versão em stage, em QA. A primeira publicação em produção
       depende do QA e do IAM em produção (Sprint 2, Bitrix). */
    status: 'EM STAGE · QA PARA A PRODUÇÃO',
    state: 'testes',
    checkpoint: '11/12/2026',
    box: { x: 170, y: 584, w: 260, h: 150 },
    ficha: {
      subtitulo: 'Dashboards, métricas e inteligência de dados da UniFast',
      tagline: 'Dados que transformam operação em visão.',
      resumo:
        'A plataforma de dashboards e inteligência da UniFast. Centraliza indicadores ' +
        'financeiros e operacionais, organizando os dados de acordo com o acesso de ' +
        'cada usuário e oferecendo uma visão clara dos resultados da operação.',
      categoria: 'Analytics & BI',
      tipo: 'Plataforma de dados e dashboards',

      visaoGeral:
        'O Metriczz (antigo FastHub Resultados) é a plataforma de indicadores, ' +
        'relatórios e dashboards do ecossistema UniFast. Transforma os dados ' +
        'operacionais da empresa em informação acessível e organizada, para que ' +
        'usuários internos e parceiros acompanhem resultados de acordo com seu ' +
        'nível de acesso e contexto.',
      problema:
        'Dados importantes da operação ficam espalhados entre diferentes fontes e ' +
        'sistemas, o que dificulta enxergar os resultados e exige consultas e análises ' +
        'manuais. O Metriczz centraliza essa experiência num único ambiente, e cada ' +
        'usuário vê apenas as informações do seu escopo.',
      funcoes: [
        'Centraliza dashboards e indicadores da operação',
        'Apresenta métricas financeiras e operacionais',
        'Oferece níveis de visualização para usuários internos e parceiros',
        'Atualiza informações vindas da plataforma de dados da UniFast',
        'Organiza dados por produtor, produto e demais contextos',
        'Deixa acessíveis os critérios usados em cada indicador',
        'Atualiza partes da interface em tempo real',
        'Mantém rastreável a origem dos dados apresentados',
      ],
      casos: [
        {
          titulo: 'SPRINT 1 · ENTREGUE EM STAGE',
          texto: 'Entregas de 16 a 24/11/2026, todas no stage. A bateria chegou a 7.824 testes verdes.',
          itens: [
            {
              nome: 'Parceiro vê só o valor líquido',
              descricao: 'A regra passou a ser aplicada no servidor (decisão de 17/11, que substitui a de 04/11).',
            },
            {
              nome: 'Saída do Firebase',
              descricao: 'Todo login passa pelo IAM do Accountzz (stage em 23/11).',
            },
            {
              nome: 'API de dados e tela de tokens desligadas',
              descricao: 'Os tokens existentes foram revogados.',
            },
            {
              nome: 'Eduzz sem fatura em dobro',
              descricao:
                'Medida a sobreposição entre API e webhook: 149 de 149 faturas sem ' +
                'duplicidade. A fatura de teste saiu e entrou o filtro por plataforma.',
            },
            {
              nome: 'Tetos e quarentena',
              descricao:
                'Limites para valores e quantidades absurdos e para datas fora de 1970 a 2100; ' +
                'eventos malformados vão para quarentena.',
            },
            {
              nome: 'Financeiro e Comercial',
              descricao:
                'Cartão «Recebíveis futuros», «Valor devido» e «Valor vencido» calculados ' +
                'pelas cobranças e respeitando os filtros, comparativo por tipo nos cartões ' +
                'e «Alunos por período» por produto.',
            },
            {
              nome: 'Cadastros',
              descricao:
                'Filtro de status em Usuários, estado próprio para pessoa excluída e ' +
                'desvincular uma chave sem remover o produtor.',
            },
            {
              nome: 'Primeira leva de bugs visuais',
              descricao:
                'Chave Eduzz com duas grafias, produtor removido que ficava preso, menu ' +
                'cortado, filtro por produtor e toque no gráfico.',
            },
            {
              nome: 'Acessos',
              descricao: 'E-mails e acesso das Edtechs configurados, além de novos acessos de parceiros.',
            },
          ],
        },
        {
          titulo: 'SPRINT 2 · CONCLUÍDO',
          itens: [
            {
              nome: 'Novo nome e visual · Campuzz Data Module Metriczz',
              descricao: 'Tarefa concluída na Sprint 2 (11/12), depois da apresentação do material visual.',
            },
            {
              nome: 'Vídeo de treinamento',
              descricao: 'Vídeo e roteiro para orientar novos usuários da plataforma (01/12).',
            },
          ],
        },
        {
          titulo: 'SPRINT 2 · EM ANDAMENTO',
          pendente: true,
          texto: 'Sprint de 30/11 a 18/12/2026.',
          itens: [
            {
              nome: 'Histórico da Eduzz pela API · prioridade máxima',
              descricao:
                'O importador está no stage e a primeira conta confirmou que a venda da API ' +
                'é reconhecida igual à do webhook. 2 de 12 contas foram comparadas; falta ' +
                'comparar e importar as demais e analisar as 7.843 faturas que nunca chegaram.',
            },
            {
              nome: 'QA no celular e no computador',
              descricao:
                'Faltam os roteiros das entregas da Sprint 1 (recebíveis futuros, alunos por ' +
                'produto, comparativo por tipo, devido e vencido, desvincular chave), os 56 ' +
                'itens de computador e o restante do convite.',
            },
            {
              nome: 'Marketing pela Meta Ads',
              descricao:
                'A aba Marketing, hoje «em breve», passa a mostrar as campanhas da Meta Ads ' +
                'por produtor. Tela construída e estudo da ligação entre conta de anúncio e ' +
                'produtor feitos; falta levar ao stage e aplicar os ajustes da validação.',
            },
            {
              nome: 'Contas da Routerfy que só enviam faturas por webhook',
              descricao:
                'Cadastro do webhook de cada conta, numa sessão curta com o responsável, ' +
                'para que as faturas delas cheguem ao Metriczz.',
            },
            {
              nome: 'Segurança',
              descricao:
                'E-mail fora do log do servidor, convite protegido contra a revogação ' +
                'simultânea e campo da credencial sem a oferta de salvar senha.',
            },
            {
              nome: 'Segunda leva de bugs e ajustes visuais',
              descricao:
                'O texto do «?» de cada medida já foi reescrito no stage. Faltam o tempo ' +
                'esgotado ao rodar a importação, a corrida entre vincular chave e remover ' +
                'produtor e os itens reprovados no QA.',
            },
          ],
        },
        {
          titulo: 'PARA A PRIMEIRA PUBLICAÇÃO EM PRODUÇÃO',
          pendente: true,
          itens: [
            {
              nome: 'Publicação na main',
              descricao:
                'Espera o fim do QA, o IAM em produção, a chave de cifra da sessão, a ' +
                'remoção das variáveis do Firebase e a conferência dos tokens. A publicação ' +
                'segue o runbook.',
            },
          ],
        },
        {
          titulo: 'BACKLOG',
          pendente: true,
          itens: [
            { nome: 'Integração Eduzz', descricao: 'No backlog do projeto, ainda sem descrição.' },
          ],
        },
      ],
      evolucao: {
        texto:
          'A primeira versão está pronta em stage e caminha para a primeira publicação ' +
          'em produção, que depende do QA e do IAM em produção. O produto passa a se ' +
          'chamar Campuzz Data Module Metriczz. Depois, o Metriczz passa a atender ' +
          'também o módulo Leads.',
        itens: [
          'Histórico completo da Eduzz importado pela API, conta a conta',
          'QA de celular e de computador concluído e primeira publicação na main',
          'Aba Marketing com as campanhas da Meta Ads por produtor',
          'Telas de gestão de leads inspiradas no Mixpanel, ainda sem prazo',
        ],
      },
      ecossistema: [
        'É a camada de visualização e consumo analítico dos dados da UniFast. Os ' +
          'dados vêm da infraestrutura analítica da empresa, são processados pela API ' +
          'do Metriczz e guardados numa camada própria para os dashboards.',
        'Usuários internos podem ter uma visão mais ampla da operação; parceiros ' +
          'veem somente os produtores, produtos e dados do próprio escopo.',
        'No módulo Vendas, atende as funções Data e Leads. A gestão de leads deixa o ' +
          'LeadsHug e passa para o Metriczz.',
      ],
      fluxo: {
        etapas: ['Pipeline Routerfy', 'Dados crus', 'Dados processados', 'API Metriczz', 'Dashboards'],
        texto:
          'A estrutura segue o modelo medalhão: os dados entram crus e são processados ' +
          'depois. A pipeline do Routerfy é a primeira fonte, e outras entram ao longo ' +
          'do tempo. A API organiza as informações, aplica as regras de acesso e ' +
          'entrega o resultado para a interface.',
      },
      seguranca:
        'Feito para isolar as informações entre usuários e organizações. As ' +
        'permissões são aplicadas pela API antes de os dados chegarem à interface, ' +
        'sem depender só do frontend: cada usuário recebe somente os dados do seu escopo.',
      integracoes: [
        {
          sistema: 'Routerfy',
          descricao: 'Pipeline de dados que já alimenta a nova estrutura.',
        },
        {
          sistema: 'Databricks',
          descricao:
            'Pipeline financeiro em bronze, silver e gold; a gold é a referência dos ' +
            'números conferidos. Em remodelação (checkpoint de 12/11/2026).',
        },
        {
          sistema: 'Gateway UniFast',
          descricao: 'Núcleo transacional: cadastros, tenancy, checkout e eventos.',
        },
        {
          sistema: 'Accountzz',
          descricao:
            'Todo login passa pelo IAM desde a saída do Firebase (stage, 23/11). A ' +
            'publicação em produção depende do IAM em produção.',
        },
        {
          sistema: 'Relatório Diário',
          descricao: 'Consome os dados do Metriczz para o relatório diário da liderança.',
        },
      ],
      tecnologia: [
        ['Frontend', 'React + Vite'],
        ['Backend', 'NestJS'],
        ['Banco de dados', 'PostgreSQL'],
        ['ORM', 'Prisma'],
        ['Dados', 'Arquitetura medalhão no Databricks'],
        ['Infraestrutura', 'Railway'],
      ],
      statusDetalhe: [
        'Sprint 2 (Bitrix, 11/12/2026). A primeira versão segue pronta em stage, com as ' +
          'entregas da Sprint 1, e ainda não foi publicada em produção.',
        'O histórico da Eduzz pela API continua como prioridade máxima: 2 de 12 contas ' +
          'comparadas. Também estão em andamento o QA, a aba Marketing com a Meta Ads, as ' +
          'contas da Routerfy por webhook e os ajustes de segurança.',
        'A tarefa do novo nome e visual, Campuzz Data Module Metriczz, foi concluída.',
      ],
      proximosPassos: [
        'Comparar e importar o histórico da Eduzz nas 10 contas restantes',
        'Concluir o QA de celular e de computador',
        'Levar a aba Marketing ao stage',
        'Publicar a primeira versão na main, com o IAM em produção',
      ],
      fonte:
        'Tarefas da Sprint 2 e do backlog no Bitrix (projeto Projetos Tech, prefixo ' +
        'Metriczz), lidas em 11/12/2026. Responsável: Gabriel Moura; vídeo de ' +
        'treinamento por Lucas Paifer.',
      papel: 'Central de métricas, relatórios e dashboards da UniFast.',
    },
  },
  {
    id: 'u4',
    code: 'U4',
    name: 'CAMPUZZ LMS',
    sub: 'GESTÃO DA APRENDIZAGEM',
    pastaFotos: 'campuzz',
    icon: 'capelo',
    status: ESTADOS.producao,
    state: 'producao',
    box: { x: 170, y: 824, w: 260, h: 150 },
    /* u4 identifica o produto LMS. Campuzz, a tecnologia transversal, é
       descrita separadamente em groups.js. A pasta de fotos continua a mesma. */
    ficha: {
      subtitulo: 'Produto de aprendizagem sobre a tecnologia Campuzz',
      tagline: 'A jornada de aprendizagem em um só lugar.',
      resumo:
        'O Campuzz LMS é o produto de gestão da aprendizagem: reúne cursos, alunos, ' +
        'turmas e a operação acadêmica. Utiliza a tecnologia Campuzz, a base que ' +
        'sustenta todo o ecossistema UniFast.',
      categoria: 'Acadêmico & Aprendizagem',
      tipo: 'LMS · Sistema de gestão da aprendizagem',
      fonte:
        'Separação entre Campuzz tecnologia e Campuzz LMS: time tech. ' +
        'Recursos acadêmicos: conteúdo e telas do produto já disponíveis nesta página. ' +
        'Ficha técnica ainda não documentada.',

      visaoGeral: [
        'Campuzz é o nome da tecnologia que move todo o ecossistema UniFast. ' +
          'Campuzz LMS é o produto de aprendizagem que utiliza essa base tecnológica.',
        'O LMS concentra a jornada acadêmica: cursos, alunos, turmas, calendário, ' +
          'comunidades, documentos e suporte. O módulo Vendas pertence à organização ' +
          'da tecnologia Campuzz e tem suas próprias funcionalidades.',
      ],
      funcoes: [
        'Organiza cursos e a entrega de conteúdo de aprendizagem',
        'Gerencia alunos e turmas',
        'Reúne o calendário da operação acadêmica',
        'Disponibiliza comunidades',
        'Centraliza documentos e solicitações acadêmicas',
        'Oferece suporte ao aluno',
      ],
      ecossistema:
        'É o produto de aprendizagem dentro do ecossistema sustentado pela tecnologia ' +
        'Campuzz. O Accountzz fornece a camada compartilhada de identidade e acesso. ' +
        'As funcionalidades comerciais são apresentadas no módulo Vendas da tecnologia Campuzz.',
      integracoes: [
        { sistema: 'Campuzz · tecnologia', descricao: 'Base tecnológica que sustenta o LMS e as demais plataformas.' },
        { sistema: 'Accountzz', descricao: 'Camada compartilhada de identidade e acesso.' },
      ],
      papel:
        'Produto de aprendizagem da UniFast, construído sobre a tecnologia Campuzz.',
    },
  },
  {
    id: 'u8',
    code: 'U8',
    name: 'CERTIFICADOR',
    sub: 'CERTIFICADOS & HISTÓRICOS',
    icon: 'certificado',
    /* Homologação aprovada em 27/11 (18 de 18 casos, dados fictícios); dados
       reais só depois das provas de proteção e recuperação do banco. */
    status: 'HOMOLOGADO · EM IMPLANTAÇÃO',
    state: 'testes',
    checkpoint: '11/12/2026',
    ficha: FICHA_CERTIFICADOR,
  },
  {
    id: 'u6',
    code: 'U6',
    name: 'RELATÓRIO DIÁRIO',
    sub: 'CONTRATOS & PAGAMENTOS',
    pastaFotos: 'relatorio-financeiro',
    icon: 'relatorio',
    status: ESTADOS.producao,
    state: 'producao',
    checkpoint: '03/11/2026',
    ficha: FICHA_RELATORIO_DIARIO,
  },
  {
    id: 'u7',
    code: 'U7',
    name: 'DATABRICKS',
    sub: 'PIPELINE FINANCEIRO',
    icon: 'grade',
    /* Pipeline em produção, base da receita Routerfy no BI; remodelação em curso. */
    status: `${ESTADOS.producao} · EM REMODELAÇÃO`,
    state: 'producao',
    checkpoint: '11/12/2026',
    ficha: FICHA_DATABRICKS,
  },
  {
    id: 'u3',
    code: 'U3',
    name: 'LEADSHUG',
    sub: 'CRM & ATENDIMENTO',
    icon: 'balao',
    /* em reconstrucao; os dois sistemas de origem seguem em producao ate
       serem cobertos por ele */
    status: `${ESTADOS.desenvolvimento} · EM REVISÃO`,
    state: 'desenvolvimento',
    checkpoint: '11/12/2026',
    box: { x: 170, y: 1064, w: 260, h: 150 },
    ficha: {
      subtitulo: 'Central de relacionamento com o cliente da UniFast',
      tagline: 'Atendimento, leads e CRM num lugar só.',
      resumo:
        'A central de relacionamento com o cliente da UniFast: atendimento, leads e ' +
        'CRM no mesmo sistema, com o WhatsApp como principal canal de conversa.',
      categoria: 'CRM & Atendimento',
      tipo: 'Central de relacionamento',

      visaoGeral: [
        'A UniFast fala com cliente por WhatsApp o dia inteiro: alguém pergunta sobre ' +
          'um curso, alguém negocia uma cobrança, alguém volta seis meses depois.',
        'O LeadsHug junta atender, acompanhar o lead e manter o relacionamento num só ' +
          'sistema, porque na prática já são o mesmo trabalho: a conversa que começa em ' +
          'dúvida vira lead, o lead vira cliente, e o cliente volta a conversar.',
      ],
      problema:
        'Hoje cada conversa termina em lugar nenhum: o histórico fica na ferramenta de ' +
        'atendimento, a ficha do cliente em outra, a campanha que o trouxe numa ' +
        'terceira, e a relação entre as três está na cabeça de quem atendeu.',
      casos: [
        {
          titulo: 'DE ONDE ELE VEM',
          texto:
            'Não nasce do zero: é a junção de dois sistemas que já rodam em produção, ' +
            'cada um resolvendo metade do problema por um canal. Os dois seguem no ar ' +
            'enquanto o produto novo cresce e serão desligados quando ele os cobrir.',
          itens: [
            {
              nome: 'Central de Modelos',
              descricao:
                'Canal oficial da Meta: templates aprovados, disparo para listas, janela ' +
                'de 24h respeitada e auditoria de atendimento.',
            },
            {
              nome: 'WhatsApp Hub',
              descricao:
                'Canal não oficial (Evolution/Baileys): grupos, fila de atendimento com ' +
                'atribuição e controle de ritmo contra banimento.',
            },
          ],
        },
        {
          titulo: 'O QUE ELE SE PROPÕE A SUBSTITUIR',
          numerado: true,
          itens: [
            {
              nome: 'Marketing relacional',
              descricao:
                'Disparo e relacionamento ao lado do histórico: quem recebe, recebe porque ' +
                'faz sentido, e a resposta cai na mesma conversa.',
            },
            {
              nome: 'CRM',
              descricao:
                'Ficha do cliente e conversa no mesmo lugar: quem atende vê quem é a ' +
                'pessoa; quem acompanha o funil vê o que foi dito.',
            },
            {
              nome: 'WhatsApp Business',
              descricao:
                'Atendimento dividido em equipe, com vários números e os dois canais, ' +
                'sabendo quem respondeu o quê e sem alternar entre aplicativos.',
            },
          ],
        },
        {
          titulo: 'O QUE ELE PROMETE',
          itens: [
            {
              nome: 'O número é a unidade',
              descricao:
                'Permissão, histórico e atendimento penduram no número ("o número do ' +
                'Financeiro"), ligado ao canal oficial, ao não oficial ou aos dois.',
            },
            {
              nome: 'Uma conversa é uma conversa',
              descricao:
                'Mesma pessoa, mesmo número: uma conversa só. O canal é detalhe de ' +
                'transporte, marcado em cada mensagem.',
            },
            {
              nome: 'Quem vê o quê',
              descricao:
                'Cada pessoa enxerga só os números concedidos a ela, regra aplicada em toda ' +
                'leitura de dado e verificada por teste.',
            },
            {
              nome: 'Regras das plataformas',
              descricao:
                'Janela de 24h da Meta e risco de banimento no canal não oficial: o produto ' +
                'avisa antes, recusa o que a plataforma recusaria e controla o ritmo.',
            },
            {
              nome: 'Histórico legível',
              descricao:
                'Quem respondeu o quê sobrevive à saída da pessoa: consultável por número e ' +
                'por contato, exportável, e não se apaga sozinho.',
            },
            {
              nome: 'API pública',
              descricao:
                'Contrato estável para sistemas parceiros lerem conversas e responderem ' +
                'sem passar por tela.',
            },
          ],
        },
        {
          titulo: 'O QUE JÁ FUNCIONA (EM STAGE)',
          itens: [
            { nome: 'Identidade e contas', descricao: 'Login, papéis e escopo por número.' },
            {
              nome: 'Números e canais',
              descricao: 'Conectar uma WABA oficial e parear um número não oficial por QR.',
            },
            {
              nome: 'Atendimento',
              descricao:
                'Inbox pelos dois canais, fila com atribuição e resposta respeitando a janela de 24h.',
            },
            {
              nome: 'Histórico',
              descricao: 'Consulta por par de números, paginada, com exportação.',
            },
            {
              nome: 'Integrações',
              descricao: 'API pública por conta, chaves e webhook de saída.',
            },
          ],
        },
        {
          titulo: 'IMPLEMENTADO NO AMBIENTE LOCAL · ATÉ A SPRINT 1',
          texto:
            'Histórias concluídas no ambiente local entre outubro e 15/11/2026, ' +
            'registradas no Bitrix em 26/11. Nenhuma delas está em produção.',
          itens: [
            {
              nome: 'Contatos',
              descricao: 'Base e perfil de contatos, com a pessoa compartilhada por vínculos explícitos (12/11).',
            },
            {
              nome: 'CRM',
              descricao:
                'Meus CRMs compartilhados entre BUs e primeiro funil (13/11); negócios ' +
                'abertos em Kanban e Lista (14/11); ganhos, perdidos e reabertura com ' +
                'histórico preservado (15/11).',
            },
            {
              nome: 'Conversa e envio',
              descricao:
                'Abrir conversa a partir do contato com primeiro envio seguro, canal ' +
                'abstrato para o envio comum e histórico completo e paginado na inbox.',
            },
            {
              nome: 'Modelos oficiais',
              descricao: 'O vendedor prepara e submete modelos oficiais da Meta (22/10).',
            },
            {
              nome: 'Instagram',
              descricao: 'DMs do Instagram atendidas na mesma BU dos WhatsApps (08/11).',
            },
            {
              nome: 'Identidade visual',
              descricao: 'Configuração de identidade visual por workspace, com testes de tela.',
            },
          ],
        },
        {
          titulo: 'EM ANDAMENTO',
          pendente: true,
          texto: 'Sem tarefas na Sprint 2; a situação abaixo é a de 09/12/2026.',
          itens: [
            {
              nome: 'Experiência integrada · ST-UI-INT-01 · em revisão',
              descricao:
                'Pessoa, negócios e conversas juntos no desenho Campuzz Connect, ' +
                'absorvendo a tela de Atendimento. A revisão independente terminou sem ' +
                'liberação: seguem abertos bloqueios na limpeza de processos da suíte de ' +
                'testes local. A próxima correção espera a aprovação do escopo.',
            },
            {
              nome: 'Typebot',
              descricao:
                'Integração implementada e testada. Falta validar um fluxo real com ' +
                'Typebot e WhatsApp oficial.',
            },
            {
              nome: 'Cadastro de números oficiais e não oficiais',
              descricao:
                'Inspirado nas jornadas da Central de Modelos e do WhatsFlow. Falta ' +
                'publicar o checkpoint na documentação de fundação.',
            },
            {
              nome: 'Fundação documental',
              descricao: 'Documentação governada do produto, faltando a verificação de encerramento.',
            },
          ],
        },
        {
          titulo: 'O QUE AINDA FALTA',
          pendente: true,
          itens: [
            { nome: 'Modelos e disparo', descricao: 'Seguem na Central de Modelos; voltam na v2.' },
            { nome: 'Grupos', descricao: 'Seguem no WhatsApp Hub.' },
            {
              nome: 'Ambiente online persistente',
              descricao:
                'Ambiente no ar para desenvolvimento e provas dos canais (ST-OPS-01), no ' +
                'backlog à espera de liberação.',
            },
            {
              nome: 'Campanhas de relacionamento',
              descricao: 'Dependem do disparo (v2) e do CRM.',
            },
          ],
        },
      ],
      ecossistema:
        'É onde a conversa com o cliente acontece. Outros sistemas falam com ele por uma ' +
        'API pública, com contrato estável; hoje o parceiro é a tecnologia Campuzz, cujo módulo ' +
        'Vendas prevê concentrar nele a mensageria (a gestão de leads passou para o Metriczz). O expert também pode contratar o LeadsHug para ' +
        'o próprio atendimento, se quiser.',
      integracoes: [
        {
          sistema: 'Campuzz · tecnologia',
          descricao: 'Parceiro pela API pública: lê conversas e responde sem passar por tela.',
        },
        { sistema: 'WhatsApp oficial (Meta)', descricao: 'WABA, templates e janela de 24h.' },
        {
          sistema: 'WhatsApp não oficial',
          descricao: 'Evolution/Baileys, pareado por QR, com controle de ritmo.',
        },
      ],
      statusDetalhe: [
        'As principais funcionalidades e telas já foram definidas a partir dos estudos ' +
          'de descoberta e validação feitos em "vibe code".',
        'Por exigir escala e segurança (disparo em massa em volume alto, preservação dos ' +
          'documentos enviados pelo cliente), o produto passa por uma reconstrução mais ' +
          'criteriosa. Já está pronta a documentação que guia o desenvolvimento: todas as ' +
          'funcionalidades mapeadas, as futuras alinhadas e a arquitetura a seguir.',
        'Bitrix, 11/12/2026: Contatos e CRM (funis, Kanban, ganhos e perdidos) estão ' +
          'implementados no ambiente local. A experiência integrada de pessoa, negócios e ' +
          'conversas no desenho Campuzz Connect segue em revisão: a revisão independente ' +
          'terminou sem liberação, por bloqueios na suíte de testes local. O LeadsHug não ' +
          'tem tarefas na Sprint 2.',
        'A liberação da primeira versão fica para depois do retorno do recesso, com a ' +
          'revisão fechada.',
      ],
      proximosPassos: [
        'Aprovar o escopo da correção, fechar os bloqueios e concluir a revisão da ST-UI-INT-01',
        'Validar um fluxo real com Typebot e WhatsApp oficial',
        'Subir o ambiente online persistente para as provas dos canais',
        'Liberar a primeira versão após o retorno do recesso',
      ],
      fonte:
        'Estudos do time tech e tarefas da Sprint 1 e do backlog no Bitrix (prefixo ' +
        'LeadsHug), lidas em 11/12/2026. Responsável: Lucas Paifer.',
      papel:
        'Central de relacionamento com o cliente da UniFast, com o WhatsApp como canal principal.',
    },
  },
  {
    id: 'u2',
    code: 'U2',
    name: 'UNINOTAS',
    sub: 'FINANCEIRO & FISCAL',
    icon: 'nota',
    /* finalizado e entregue a equipe; o login pelo Accountzz vem depois */
    status: `${ESTADOS.producao} · CORREÇÃO A PUBLICAR`,
    state: 'producao',
    checkpoint: '11/12/2026',
    box: { x: 1010, y: 824, w: 260, h: 150 },
    ficha: {
      subtitulo: 'Gestão centralizada de notas fiscais da UniFast',
      tagline: 'Todo o fluxo fiscal em um só lugar.',
      resumo:
        'A plataforma de gestão de notas fiscais da UniFast. Centraliza o ' +
        'acompanhamento das emissões, identifica e traduz falhas para a equipe ' +
        'financeira e evolui para concentrar todo o processo fiscal, da emissão ao ' +
        'tratamento e acompanhamento das notas.',
      categoria: 'Financeiro & Fiscal',
      tipo: 'Plataforma de gestão fiscal',

      visaoGeral: [
        'O UniNotas (antigo MonitorNotes) acompanha e, aos poucos, centraliza a ' +
          'emissão e a gestão de notas fiscais da UniFast.',
        'Hoje ele monitora os eventos de emissão enviados ao SmartNotas, identifica ' +
          'falhas, traduz erros técnicos em informação compreensível e deixa a equipe ' +
          'financeira acompanhar e registrar o tratamento de cada caso.',
      ],
      problema:
        'A emissão de notas passa por integrações entre vários sistemas, e quando ' +
        'uma emissão falha o erro pode ficar só em logs técnicos. Validação, nota ' +
        'duplicada ou serviço fora do ar acabam exigindo análise manual de respostas ' +
        'e logs extensos. O UniNotas transforma esses eventos em informação clara e ' +
        'acionável.',
      funcoesTitulo: 'O QUE FAZ HOJE',
      funcoes: [
        'Monitora os eventos de emissão de notas fiscais',
        'Identifica notas emitidas com sucesso ou com erro',
        'Classifica os diferentes tipos de falha',
        'Traduz mensagens técnicas em orientações claras',
        'Aponta os campos que precisam ser corrigidos',
        'Registra o tratamento feito pela equipe financeira',
        'Guarda o histórico dos tratamentos sem alterar os logs originais',
        'Mostra indicadores de volume de emissões e erros',
        'Tem monitoramento externo para detectar aumento de falhas',
      ],
      casos: [{
        titulo: 'TIPOS DE ERRO TRATADOS',
        itens: [
          { nome: 'Duplicidade', descricao: 'Identifica quando a nota já foi emitida antes.' },
          {
            nome: 'Validação',
            descricao:
              'Interpreta dados obrigatórios ausentes ou inválidos e diz quais corrigir.',
          },
          {
            nome: 'Indisponibilidade',
            descricao: 'Detecta falhas de comunicação ou serviços de emissão fora do ar.',
          },
        ],
      },
      {
        titulo: 'SPRINT 1 · CONCLUÍDO',
        itens: [
          {
            nome: 'Sincronização histórica corrigida',
            descricao:
              'A sincronização do histórico foi corrigida em 17/11, julho voltou a fechar e a ' +
              'exportação em CSV foi liberada. Validado localmente com 478 testes de backend ' +
              'e 35 de integração.',
          },
          {
            nome: 'API Smart Notas devolve notas negadas e com erro',
            descricao:
              'Na conciliação de outubro, o relatório tinha 5.121 notas e a API 4.148: as 973 ' +
              'que faltavam eram 891 negadas e 82 com erro. A versão atualizada da API, que ' +
              'devolve todos os status, já está no ar e resolveu a diferença.',
          },
        ],
      },
      {
        titulo: 'SPRINT 2 · AGUARDANDO',
        pendente: true,
        itens: [
          {
            nome: 'Checkout FastPay no Nota Gateway (e-Notas)',
            descricao:
              'Encaminhar as vendas elegíveis do checkout FastPay à emissão fiscal e ' +
              'acompanhar o retorno de cada nota, sem emissão duplicada. A chave da API foi ' +
              'recusada no primeiro teste; espera a confirmação do titular da conta.',
          },
        ],
      },
      {
        titulo: 'BACKLOG',
        pendente: true,
        itens: [
          {
            nome: 'Consulta de notas no novo backoffice',
            descricao: 'Migrar a consulta de notas do backoffice antigo (unifast.net.br) para o novo.',
          },
          {
            nome: 'Monitor para produtores externos',
            descricao:
              'Versão do monitor para atender outros produtores, com levantamento de uma BU ' +
              'para testar a integração com a Smart Notas.',
          },
          {
            nome: 'Emissão pelo e-Notas',
            descricao: 'Adiada; retomada pela integração do checkout FastPay ao Nota Gateway.',
          },
        ],
      }],
      evolucao: {
        texto:
          'O UniNotas está deixando de ser só um monitor para virar a plataforma ' +
          'central de gestão fiscal da UniFast. Com a nova API do fornecedor de ' +
          'emissão, todas as etapas do processo passam a acontecer dentro dele, e a ' +
          'operação deixa de usar sistemas externos diretamente.',
        itens: [
          'Solicitação de emissão de notas',
          'Consulta do status de emissão',
          'Identificação e tratamento de falhas',
          'Reprocessamento e reenvio de notas',
          'Consulta dos documentos emitidos',
          'Acompanhamento do ciclo completo da nota',
          'Histórico das ações da equipe',
          'Indicadores operacionais e financeiros das emissões',
        ],
      },
      ecossistema:
        'Hoje o fluxo parte dos eventos de venda enviados ao serviço de emissão; o ' +
        'UniNotas lê os registros gerados, interpreta o resultado e entrega a ' +
        'informação para a equipe financeira. Com a evolução, ele passa a falar ' +
        'direto com a API fiscal e a entregar o resultado aos demais sistemas da ' +
        'empresa.',
      fluxo: [
        {
          rotulo: 'Atual',
          etapas: ['Venda', 'Routerfy', 'SmartNotas', 'Logs', 'UniNotas'],
        },
        {
          rotulo: 'Planejado',
          planejado: true,
          etapas: ['Sistemas UniFast', 'UniNotas', 'API de emissão fiscal'],
        },
      ],
      monitoramento:
        'Acompanha automaticamente a quantidade de erros em períodos recentes e ' +
        'classifica os eventos em níveis de alerta, para que ferramentas externas ' +
        'de monitoramento percebam rápido qualquer anormalidade na emissão.',
      segurancaTitulo: 'SEGURANÇA E INTEGRIDADE',
      seguranca:
        'Os registros originais do processo de emissão são tratados como somente ' +
        'leitura. As ações da equipe financeira ficam registradas à parte, o que ' +
        'preserva o histórico original e garante rastreabilidade de cada tratamento.',
      tecnologia: [
        ['Frontend', 'React + Vite'],
        ['Backend', 'NestJS'],
        ['Banco de dados', 'PostgreSQL'],
        ['ORM', 'Prisma'],
        ['Infraestrutura', 'Railway'],
        ['Monitoramento', 'UptimeRobot'],
        ['Integração fiscal', 'SmartNotas / API fiscal'],
      ],
      integracoes: [
        {
          sistema: 'SmartNotas',
          nota: 'conectado',
          descricao: 'API de emissão fiscal do fornecedor, já ligada ao UniNotas.',
        },
        {
          sistema: 'Accountzz',
          nota: 'próximo passo',
          descricao: 'Login da equipe pelo núcleo de identidade.',
        },
      ],
      statusDetalhe: [
        'Finalizado e entregue à equipe, em produção e conectado à API ' +
          'disponibilizada pelo SmartNotas.',
        'Sprint 1 (Bitrix, 27/11/2026): a correção da sincronização histórica e a ' +
          'exportação em CSV estão prontas e validadas localmente; falta acompanhar o PR ' +
          'e a liberação em produção.',
        'Sprint 2 (Bitrix, 11/12/2026): a integração do checkout FastPay ao Nota Gateway ' +
          '(e-Notas) espera uma chave de API válida.',
      ],
      proximosPassos: [
        'Publicar em produção a correção da sincronização e a exportação',
        'Validar a chave do Nota Gateway e integrar o checkout FastPay',
        'Login pelo Accountzz',
      ],
      papel:
        'Plataforma central de emissão, monitoramento e gestão de notas fiscais da UniFast.',
    },
  },
  {
    id: 'u5',
    code: 'U5',
    name: 'PAILON',
    sub: 'PRODUTO & TECH',
    icon: 'harness',
    status: ESTADOS.desenvolvimento,
    state: 'desenvolvimento',
    box: { x: 1010, y: 1064, w: 260, h: 150 },
    /* Pailon (antes Delphi AI). Ocupa o lugar do antigo Design System, que passa a viver dentro do
       harness (a ficha nao cita isso). Conteudo do repositorio delphi-ai (metodo
       PACED) e do foundation_documentation de cada projeto; a visao de
       servico (HaaS) vem do time tech e de um documento de estrategia do
       proprio repositorio, ainda "a discutir". */
    ficha: {
      subtitulo: 'Visão de produto e apoio ao time tech',
      tagline: 'Antecipa a visão do produto e facilita o trabalho do time tech.',
      resumo:
        'O Pailon antecipa a visão do produto e facilita o trabalho do time tech. ' +
        'Gerencia o processo de desenvolvimento com agentes de IA: as ' +
        'mesmas regras, tarefas e verificações para todas as equipes, e visibilidade ' +
        'para a gestão decidir com dados concretos.',
      categoria: 'Engenharia & Governança',
      tipo: 'Harness as a Service',

      visaoGeral: [
        'O Pailon é o harness de desenvolvimento da UniFast. Por trás dele está o ' +
          'PACED, um método interno de ' +
          'engenharia em que cada projeto deixa mais regras automáticas do que ' +
          'consumiu, e a complexidade acumulada acelera o código certo em vez de travar.',
        'O objetivo é virar Harness as a Service: gerenciar o processo de ' +
          'desenvolvimento como um serviço e, ao fazer isso, dar visibilidade e ' +
          'governança com dados concretos.',
      ],
      problema: [
        'A IA aproximou a gestão do código e do produto. Mas, ao mesmo tempo, ' +
          'dificultou a governança e a colaboração em equipes mais complexas, cada uma ' +
          'usando uma ferramenta diferente, um agente diferente.',
        'E a gestão, próxima do produto, não tem a visibilidade adequada para a ' +
          'tomada de decisão.',
      ],
      funcoes: [
        'Dá a qualquer agente (Claude Code, Codex, Gemini, Cline) as mesmas regras',
        'Organiza o trabalho em tarefas com aprovação explícita antes de mexer no código',
        'Exige evidência de cada critério de pronto antes de uma entrega',
        'Barra automaticamente o que não passa nas verificações',
        'Junta regras gerais, regras de cada tecnologia e regras de cada projeto',
        'Mantém um CI único, assinado por todos os projetos',
        'Registra em cada sessão quais regras pegaram problemas e quais deixaram passar',
        'Separa papéis de trabalho: estratégia, código, DevOps, qualidade e segurança',
      ],
      casos: [
        {
          titulo: 'TRÊS CAMADAS DE GOVERNANÇA',
          numerado: true,
          itens: [
            {
              nome: 'Instruções',
              descricao:
                'Regras que o agente interpreta. As do projeto vencem as da tecnologia, ' +
                'que vencem as gerais.',
            },
            {
              nome: 'Determinística',
              descricao:
                'Scripts e verificações que o agente tem de obedecer: o que não passa, ' +
                'não segue.',
            },
            {
              nome: 'Padrões',
              descricao: 'Soluções reutilizáveis e erros conhecidos, versionados.',
            },
          ],
        },
        {
          titulo: 'FOUNDATION DOCUMENTATION',
          texto:
            'Cada projeto tem o seu foundation_documentation: as regras e as tarefas ' +
            'daquele projeto, lidas pelo Pailon antes de qualquer trabalho.',
          itens: [
            {
              nome: 'Constituição',
              descricao:
                'A stack e as decisões do projeto; é ela que ativa as regras certas.',
            },
            {
              nome: 'Tarefas',
              descricao: 'Ativas, em promoção e concluídas, cada uma com a sua evidência.',
            },
            {
              nome: 'Regras locais',
              descricao: 'O que vale só para aquele projeto, acima das regras gerais.',
            },
            {
              nome: 'Métricas',
              descricao: 'O registro de cada regra disparada, sessão a sessão.',
            },
          ],
        },
      ],
      evolucao: {
        texto:
          'Hoje o Pailon funciona dentro de cada repositório, com arquivos e scripts ' +
          'locais. Isso atende bem uma pessoa ou um agente, mas mostra limites quando ' +
          'várias pessoas e vários agentes trabalham em paralelo. A evolução é levar o ' +
          'estado da operação para um serviço central, mantendo código e arquitetura no Git.',
        itens: [
          'Tarefas, dependências e travas num lugar só',
          'Andamento visível em tempo real',
          'Passagem de trabalho entre pessoas e agentes sem perder contexto',
          'Métricas consolidadas para a gestão decidir',
        ],
      },
      ecossistema:
        'Fica por trás dos outros sistemas: cada repositório assina o Pailon e herda as ' +
        'mesmas regras, verificações e CI. Ao gerenciar o processo, ele também gera os ' +
        'dados que faltavam para a gestão acompanhar e decidir.',
      integracoes: [
        {
          sistema: 'Agentes de IA',
          descricao: 'Claude Code, Codex, Gemini e Cline leem as mesmas regras e tarefas.',
        },
        {
          sistema: 'GitHub Actions',
          descricao: 'CI compartilhado: os projetos assinam o mesmo fluxo de verificações.',
        },
      ],
      tecnologia: [
        ['Método', 'PACED'],
        ['Versão', '0.6'],
        ['Verificações', 'Python e shell'],
        ['Regras e tarefas', 'Markdown + JSON Schema'],
        ['CI', 'GitHub Actions'],
        ['Agentes', 'Claude Code, Codex, Gemini, Cline'],
      ],
      statusDetalhe:
        'O método e as ferramentas já existem (versão 0.6): regras, verificações ' +
        'automáticas, tarefas com evidência e CI compartilhado. O Harness as a Service ' +
        'está em desenvolvimento.',
      proximosPassos: [
        'Definir o Pailon como Harness as a Service',
        'Centralizar tarefas, travas e métricas num serviço',
        'Dar à gestão a visibilidade do processo com dados concretos',
      ],
      papel: 'Antecipa a visão do produto e facilita o trabalho do time tech em toda a UniFast.',
      fonte:
        'Repositório delphi-ai (origem do Pailon) e foundation_documentation; a visão de serviço vem do ' +
        'time tech.',
    },
  },
  {
    id: 'u9',
    code: 'U9',
    name: 'MCP BITRIX24',
    sub: 'IA & GESTÃO DE TAREFAS',
    icon: 'conector',
    /* Em produção no Railway desde 19/11; feed e convites aceitos em 24/11. */
    status: ESTADOS.producao,
    state: 'producao',
    checkpoint: '11/12/2026',
    ficha: FICHA_MCP_BITRIX24,
  },
  {
    id: 'u10',
    code: 'U10',
    name: 'DATAFAST',
    sub: 'CONTRATOS, FATURAS & TRANSAÇÕES',
    icon: 'tabela',
    /* Entregas da Sprint 2 concluídas e serviços ativos no Railway (10/12).
       Fica em testes até o time confirmar o uso pela equipe financeira. */
    status: 'NO AR NO RAILWAY',
    state: 'testes',
    checkpoint: '11/12/2026',
    ficha: FICHA_DATAFAST,
  },
]
