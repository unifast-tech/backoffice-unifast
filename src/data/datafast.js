/* Conteúdo das tarefas da Sprint 2 no Bitrix (projeto Projetos Tech, prefixo
   [DataFast]), lidas em 11/12/2026. O status e a identificação ficam no
   catálogo systems.js. Os totais financeiros da empresa ficam fora da página. */
export const FICHA_DATAFAST = {
  subtitulo: 'Consulta financeira de contratos, faturas e transações',
  tagline: 'Os dados financeiros conferidos, com acesso controlado.',
  resumo:
    'Aplicação da equipe financeira para consultar contratos, faturas e transações ' +
    'num banco próprio, sincronizado com as camadas do pipeline. Tem perfis de acesso, ' +
    'exportação pelos filtros da tela e um fluxo auditável de correções.',
  categoria: 'Financeiro & Fiscal',
  tipo: 'Aplicação web · API e frontend',

  visaoGeral: [
    'O DataFast leva para uma aplicação própria os dados financeiros que o pipeline ' +
      'organiza: contratos, faturas e transações, cada um em sua aba, com indicadores ' +
      'que seguem os mesmos filtros das linhas.',
    'A origem é só de leitura. O DataFast copia as camadas Silver e Bronze para um ' +
      'PostgreSQL próprio e guarda as correções da equipe à parte, sem alterar o dado ' +
      'original.',
  ],
  problema:
    'A equipe financeira precisava consultar e exportar contratos, faturas e transações ' +
    'sem depender de consultas técnicas, e corrigir um dado sem apagar o original nem ' +
    'deixar de refletir a correção em todos os números relacionados.',
  funcoes: [
    'Abas de Contratos, Faturas e Transações, com indicadores pelos mesmos filtros',
    'Sincronização Silver e Bronze repetível, com registro de cada execução',
    'Login e perfis Admin, Financeiro e Leitor, validados no backend',
    'Exportação pelos filtros da tela, liberada para Admin e Financeiro',
    'Correções guardadas à parte, com autor, data, motivo, valor anterior e reversão',
    'API compartilhada para outras aplicações',
  ],
  casos: [
    {
      titulo: 'SPRINT 2 · CONCLUÍDO',
      texto: 'Tarefas criadas em 04/12 e 10/12/2026, todas concluídas.',
      itens: [
        {
          nome: 'Indicadores conferidos com o Databricks',
          descricao:
            'Fórmulas de valor contratado, valor pago e totais por aba e status ' +
            'conferidas com o Financeiro e com as regras da camada gold. Cartões, ' +
            'agregações e linhas usam a mesma regra e os mesmos filtros.',
        },
        {
          nome: 'Aba Faturas',
          descricao:
            'Pareamento entre fatura e transação sem duplicar faturas, com regra para ' +
            'número, forma e processador de pagamento. Campos ainda sem fonte aparecem ' +
            'como indisponíveis, sem esconder a linha.',
        },
        {
          nome: 'Sincronização Silver e Bronze',
          descricao:
            'Ordem automatizada, escrita só no banco próprio e registro de duração, ' +
            'contagens, falhas e última execução, com checagem de atualidade dos dados.',
        },
        {
          nome: 'Autenticação e perfis de acesso',
          descricao: 'Admin, Financeiro e Leitor aplicados às rotas e ações, com segredos fora do navegador.',
        },
        {
          nome: 'Exportação',
          descricao: 'Exporta o recorte filtrado de cada aba; o Leitor é bloqueado no backend.',
        },
        {
          nome: 'Fluxo de correções',
          descricao:
            'Correções propagadas a contratos, faturas, transações, indicadores e ' +
            'exportações, com histórico e reversão.',
        },
        {
          nome: 'Frontend em repositório próprio · 10/12',
          descricao:
            'O frontend saiu do repositório da API, que segue pronta para outras ' +
            'aplicações. Os quatro serviços estão ativos no Railway, no mesmo domínio.',
        },
      ],
    },
  ],
  ecossistema:
    'Fica em Financeiro & Fiscal, ao lado do UniNotas. Lê as camadas que o pipeline do ' +
    'Databricks prepara e toma a camada gold como referência dos indicadores.',
  fluxo: {
    etapas: ['Origem (somente leitura)', 'Sincronização Silver e Bronze', 'PostgreSQL DataFast', 'API', 'Frontend'],
    texto:
      'A sincronização copia as camadas para o banco próprio, sem levar o conteúdo bruto ' +
      'dos eventos. A API aplica perfis e correções antes de entregar os dados à tela e ' +
      'às exportações.',
  },
  seguranca:
    'A origem é só de leitura e as correções ficam guardadas à parte. As permissões ' +
    'são verificadas no backend, os segredos ficam fora do código do navegador e os ' +
    'logs não registram credenciais nem dados pessoais brutos.',
  integracoes: [
    { sistema: 'Databricks', descricao: 'Referência das regras e dos indicadores (camada gold).' },
    { sistema: 'Railway', descricao: 'API, frontend, banco e sincronização ativos.' },
  ],
  tecnologia: [
    ['Frontend', 'React + Vite'],
    ['Backend', 'NestJS, API modular'],
    ['Banco de dados', 'PostgreSQL'],
    ['Infraestrutura', 'Railway'],
  ],
  statusDetalhe: [
    'Sprint 2 (Bitrix, 11/12/2026). As seis entregas planejadas em 04/12 foram ' +
      'concluídas: indicadores, aba Faturas, sincronização, perfis, exportação e ' +
      'correções.',
    'Em 10/12 o frontend ganhou repositório próprio, e a API ficou pronta para ser ' +
      'usada por outras aplicações.',
  ],
  proximosPassos: 'Ligar outras aplicações à API compartilhada',
  fonte:
    'Tarefas da Sprint 2 no Bitrix (prefixo DataFast), lidas em 11/12/2026. ' +
    'Responsável: Lucas Paifer.',
  papel: 'Consulta financeira de contratos, faturas e transações da UniFast.',
}
