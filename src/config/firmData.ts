/**
 * ============================================================================
 *  CONFIGURAÇÃO INSTITUCIONAL CENTRAL
 * ============================================================================
 *  Quase todo o conteúdo do site vem deste arquivo: identidade, contatos,
 *  áreas de atuação, sócios, artigos, FAQ, textos jurídicos e SEO.
 *
 *  REGRA: campos com string vazia ('') são tratados como "pendentes de
 *  configuração". O site não exibe dados inventados — mostra um aviso
 *  discreto ou oculta o elemento até que a informação real seja preenchida.
 *
 *  Quando todos os dados reais estiverem cadastrados, altere `isDemo` para
 *  `false` para remover os avisos de identidade demonstrativa.
 * ============================================================================
 */
import type { Article, FaqItem, FirmData, PracticeArea } from './types.ts'

const FIRM_NAME = 'Vanguardia & Alencar'

/* --------------------------------------------------------------------------
 * Áreas de atuação
 * ------------------------------------------------------------------------ */
const practiceAreas: PracticeArea[] = [
  {
    id: 'empresarial',
    index: '01',
    title: 'Direito Empresarial e Societário',
    shortTitle: 'Empresarial e Societário',
    icon: 'building',
    pattern: 'arches',
    summary:
      'Estruturação, governança e segurança jurídica para a vida das empresas — da constituição às operações societárias mais sensíveis.',
    highlights: ['Governança societária', 'Acordos de sócios', 'Operações societárias'],
    overview:
      'Envolve as relações jurídicas que estruturam e sustentam a atividade empresarial: a escolha do tipo societário, a organização da governança, a relação entre sócios e administradores, a elaboração e a revisão de contratos e a condução de operações como reorganizações, entradas e saídas de sócios.',
    preventive: [
      'Revisão de contratos sociais, estatutos e instrumentos empresariais',
      'Mapeamento de riscos societários e contratuais',
      'Políticas internas de governança e de alçadas decisórias',
    ],
    advisory: [
      'Estruturação e reorganização societária',
      'Elaboração de acordos de sócios e de acionistas',
      'Apoio jurídico em negociações e operações empresariais',
    ],
    litigation: [
      'Conflitos societários e dissolução parcial de sociedades',
      'Disputas contratuais empresariais',
      'Discussões sobre responsabilidade de administradores',
    ],
    contexts: [
      'Empresas em fase de constituição ou de expansão',
      'Sociedades familiares em transição de gestão',
      'Sócios que desejam formalizar regras de convivência e de saída',
      'Organizações que avaliam operações de reorganização',
    ],
  },
  {
    id: 'tributario',
    index: '02',
    title: 'Planejamento Tributário',
    shortTitle: 'Planejamento Tributário',
    icon: 'landmark',
    pattern: 'grid',
    summary:
      'Leitura técnica do sistema tributário para decisões mais seguras, com atenção à transição trazida pela Reforma Tributária.',
    highlights: ['Reforma Tributária', 'Revisão fiscal', 'Defesas administrativas'],
    overview:
      'Compreende a análise da carga tributária incidente sobre operações, estruturas e atividades, a avaliação de alternativas lícitas de organização e o acompanhamento das mudanças normativas — em especial a transição para o novo modelo de tributação sobre o consumo.',
    preventive: [
      'Diagnóstico de riscos e contingências fiscais',
      'Revisão de procedimentos e obrigações acessórias, em conjunto com a equipe contábil',
      'Avaliação dos impactos da Reforma Tributária sobre o negócio',
    ],
    advisory: [
      'Planejamento tributário dentro dos limites legais',
      'Pareceres sobre operações e enquadramentos',
      'Revisão de contratos sob a ótica tributária',
    ],
    litigation: [
      'Defesas em autos de infração e processos administrativos',
      'Medidas judiciais em matéria tributária',
      'Acompanhamento de pedidos de restituição e compensação',
    ],
    contexts: [
      'Empresas revendo sua estrutura diante da Reforma Tributária',
      'Grupos com operações em diferentes estados ou municípios',
      'Contribuintes fiscalizados ou autuados',
      'Famílias organizando patrimônio com repercussões fiscais',
    ],
  },
  {
    id: 'contencioso',
    index: '03',
    title: 'Contencioso Cível Complexo',
    shortTitle: 'Contencioso Cível',
    icon: 'scale',
    pattern: 'columns',
    summary:
      'Condução técnica de disputas cíveis de maior complexidade, com estratégia processual definida desde o primeiro movimento.',
    highlights: ['Estratégia processual', 'Disputas contratuais', 'Responsabilidade civil'],
    overview:
      'Abrange a representação em litígios cíveis que exigem análise aprofundada de fatos, documentos e teses jurídicas — em juízo, em arbitragem ou em fases pré-contenciosas —, sempre avaliando a conveniência de soluções consensuais.',
    preventive: [
      'Avaliação de riscos antes do litígio',
      'Notificações e organização documental',
      'Análise de cláusulas de solução de conflitos',
    ],
    advisory: [
      'Estudo de viabilidade e de cenários processuais',
      'Estratégias de negociação e de mediação',
      'Pareceres sobre teses e precedentes aplicáveis',
    ],
    litigation: [
      'Ações de cobrança, indenizatórias e contratuais',
      'Atuação perante tribunais e instâncias superiores',
      'Procedimentos arbitrais',
    ],
    contexts: [
      'Empresas envolvidas em disputas contratuais relevantes',
      'Pessoas físicas em litígios patrimoniais',
      'Partes que desejam avaliar riscos antes de litigar',
      'Processos em fase recursal',
    ],
  },
  {
    id: 'trabalhista',
    index: '04',
    title: 'Direito Trabalhista Estratégico',
    shortTitle: 'Trabalhista Estratégico',
    icon: 'users',
    pattern: 'diagonal',
    summary:
      'Prevenção de passivos e condução responsável das relações de trabalho, com foco em conformidade e segurança jurídica.',
    highlights: ['Gestão de passivos', 'Conformidade trabalhista', 'Reclamações trabalhistas'],
    overview:
      'Envolve a orientação jurídica nas relações de trabalho — da estruturação de contratos e práticas internas à condução de negociações individuais e coletivas e de demandas trabalhistas.',
    preventive: [
      'Diagnóstico de práticas e documentos trabalhistas',
      'Políticas internas e orientação de lideranças',
      'Revisão de modelos de contratação',
    ],
    advisory: [
      'Orientação em desligamentos e reestruturações',
      'Apoio em negociações coletivas',
      'Pareceres sobre jornada, remuneração e benefícios',
    ],
    litigation: [
      'Atuação em reclamações trabalhistas',
      'Acompanhamento de fiscalizações e procedimentos administrativos',
      'Atuação em instâncias recursais',
    ],
    contexts: [
      'Empresas em crescimento estruturando suas equipes',
      'Organizações em processo de reestruturação',
      'Empregadores que desejam mapear passivos trabalhistas',
      'Profissionais com dúvidas sobre direitos e obrigações contratuais',
    ],
  },
  {
    id: 'imobiliario',
    index: '05',
    title: 'Direito Imobiliário e Patrimonial',
    shortTitle: 'Imobiliário e Patrimonial',
    icon: 'house',
    pattern: 'circles',
    summary:
      'Segurança jurídica em operações imobiliárias e na organização do patrimônio, com análise documental criteriosa.',
    highlights: ['Due diligence imobiliária', 'Contratos imobiliários', 'Planejamento patrimonial'],
    overview:
      'Compreende a análise e a estruturação de operações de compra, venda, locação e incorporação, a verificação documental de imóveis e das partes envolvidas e a organização patrimonial e sucessória de pessoas e famílias.',
    preventive: [
      'Due diligence de imóveis e de contrapartes',
      'Análise de matrículas, certidões e ônus',
      'Estruturação de garantias contratuais',
    ],
    advisory: [
      'Elaboração e revisão de contratos imobiliários',
      'Planejamento patrimonial e sucessório',
      'Apoio em regularizações registrais',
    ],
    litigation: [
      'Ações possessórias e de despejo',
      'Disputas contratuais imobiliárias',
      'Conflitos condominiais e de vizinhança',
    ],
    contexts: [
      'Aquisição ou venda de imóveis de valor relevante',
      'Famílias organizando a sucessão patrimonial',
      'Empresas com portfólio imobiliário',
      'Proprietários e locatários em situação de conflito',
    ],
  },
  {
    id: 'digital',
    index: '06',
    title: 'Direito Digital e Proteção de Dados',
    shortTitle: 'Digital e Proteção de Dados',
    icon: 'fingerprint',
    pattern: 'nodes',
    summary:
      'Adequação à LGPD, governança de dados e segurança jurídica para negócios que operam no ambiente digital.',
    highlights: ['LGPD', 'Governança de dados', 'Contratos de tecnologia'],
    overview:
      'Abrange a adequação de organizações à Lei Geral de Proteção de Dados Pessoais, a estruturação de programas de governança em privacidade, a elaboração de documentos e contratos de tecnologia e a resposta a incidentes envolvendo dados pessoais.',
    preventive: [
      'Mapeamento de dados e avaliação de riscos',
      'Políticas de privacidade e de segurança da informação',
      'Treinamento de equipes',
    ],
    advisory: [
      'Programas de adequação à LGPD',
      'Contratos de tecnologia, licenciamento e software como serviço',
      'Apoio ao encarregado pelo tratamento de dados pessoais',
    ],
    litigation: [
      'Resposta a incidentes de segurança e comunicação à ANPD',
      'Atuação em processos administrativos sancionadores',
      'Demandas envolvendo dados pessoais e ambiente digital',
    ],
    contexts: [
      'Empresas que tratam grande volume de dados pessoais',
      'Startups e negócios de tecnologia',
      'Organizações que sofreram incidentes de segurança',
      'Empresas que contratam ou fornecem soluções digitais',
    ],
  },
]

/* --------------------------------------------------------------------------
 * Publicações — conteúdo informativo, não constitui parecer jurídico.
 * Revise datas e referências antes de publicar e sempre que a legislação mudar.
 * ------------------------------------------------------------------------ */
const EDITORIAL = `${FIRM_NAME} · Conteúdo editorial`

const articles: Article[] = [
  {
    slug: 'reforma-tributaria-transicao-empresas',
    category: 'Tributário',
    title: 'Reforma Tributária: o que a transição exige das empresas',
    excerpt:
      'A substituição gradual dos tributos sobre o consumo por CBS e IBS altera preços, contratos e sistemas. Compreender o cronograma é o primeiro passo para atravessar a transição com segurança.',
    publishedAt: '2026-11-18',
    author: EDITORIAL,
    body: [
      {
        type: 'p',
        text: 'A Emenda Constitucional nº 132/2023 inaugurou a mais ampla reformulação da tributação sobre o consumo desde a Constituição de 1988. Regulamentada pela Lei Complementar nº 214/2025 — e complementada por normas posteriores, como a Lei Complementar nº 227/2026 —, a reforma substitui gradualmente PIS, Cofins, IPI, ICMS e ISS por um modelo dual de imposto sobre valor agregado: a Contribuição sobre Bens e Serviços (CBS), de competência federal, e o Imposto sobre Bens e Serviços (IBS), compartilhado entre estados e municípios. Também foi instituído o Imposto Seletivo, incidente sobre bens e serviços prejudiciais à saúde ou ao meio ambiente.',
      },
      { type: 'h3', text: 'Uma transição longa, com marcos definidos' },
      {
        type: 'p',
        text: 'A mudança não acontece de uma só vez. Em 2026, a CBS e o IBS passaram a ser destacados com alíquotas de teste, voltadas principalmente à adaptação de sistemas e procedimentos. A partir de 2027, a CBS assume seu papel definitivo e o PIS e a Cofins deixam de existir. Entre 2029 e 2032, o ICMS e o ISS são reduzidos progressivamente, enquanto o IBS ganha peso, até que o novo modelo esteja integralmente em vigor em 2033.',
      },
      {
        type: 'p',
        text: 'Durante esse período, as empresas conviverão com dois sistemas simultâneos — o que exige atenção redobrada a obrigações acessórias, créditos e precificação.',
      },
      { type: 'h3', text: 'Onde estão os principais impactos' },
      {
        type: 'list',
        items: [
          'Precificação: a não cumulatividade ampla e a tributação no destino podem alterar margens e a competitividade relativa de produtos e serviços.',
          'Contratos de longo prazo: cláusulas de reajuste e de equilíbrio econômico-financeiro merecem revisão para contemplar a mudança de tributos durante sua vigência.',
          'Cadeia de fornecedores: o aproveitamento de créditos passa a depender, em grande medida, da regularidade dos fornecedores e do efetivo recolhimento do tributo.',
          'Sistemas e processos: emissão de documentos fiscais, apuração e conciliação precisam ser adaptados aos novos campos, regras e mecanismos de recolhimento.',
          'Incentivos fiscais: benefícios vinculados ao ICMS têm tratamento próprio na transição, o que demanda análise caso a caso.',
        ],
      },
      { type: 'h3', text: 'Preparação é uma decisão estratégica' },
      {
        type: 'p',
        text: 'A transição não é apenas uma questão contábil. Ela envolve decisões jurídicas sobre estrutura societária, contratos, localização de operações e relacionamento com fornecedores e clientes. Empresas que mapeiam seus riscos com antecedência ganham tempo para ajustar contratos, revisar a precificação e organizar a governança fiscal com segurança.',
      },
      {
        type: 'quote',
        text: 'Como a regulamentação segue em evolução — inclusive por atos infralegais e por deliberações dos órgãos responsáveis pela administração dos novos tributos —, o acompanhamento contínuo das normas é parte indispensável de qualquer planejamento.',
      },
    ],
    references: [
      {
        label: 'Emenda Constitucional nº 132, de 20 de dezembro de 2023',
        url: 'https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc132.htm',
      },
      {
        label: 'Lei Complementar nº 214, de 16 de janeiro de 2025',
        url: 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm',
      },
      { label: 'Lei Complementar nº 227, de 13 de janeiro de 2026' },
    ],
  },
  {
    slug: 'governanca-planejamento-patrimonial-familiar',
    category: 'Patrimonial',
    title: 'Governança e planejamento patrimonial: organizar hoje para preservar amanhã',
    excerpt:
      'Sem organização prévia, a sucessão pode se tornar longa, custosa e conflituosa. O planejamento patrimonial oferece previsibilidade — dentro dos limites que a lei estabelece.',
    publishedAt: '2026-10-29',
    author: EDITORIAL,
    body: [
      {
        type: 'p',
        text: 'Patrimônios familiares construídos ao longo de gerações costumam reunir imóveis, participações societárias, investimentos e, muitas vezes, uma empresa que concentra a história da família. Sem organização prévia, a sucessão pode se transformar em um processo longo, custoso e sujeito a conflitos — justamente no momento em que a continuidade mais importa.',
      },
      { type: 'h3', text: 'Planejar não é apenas reduzir custos' },
      {
        type: 'p',
        text: 'O planejamento patrimonial é frequentemente associado à economia tributária, mas seu objetivo principal é outro: dar previsibilidade à transmissão do patrimônio, respeitando a vontade de quem o construiu e os limites impostos pela lei — como a reserva da legítima dos herdeiros necessários, prevista no Código Civil.',
      },
      { type: 'h3', text: 'Instrumentos que podem compor a estratégia' },
      {
        type: 'list',
        items: [
          'Testamento, para disciplinar a parte disponível do patrimônio e outras disposições de última vontade.',
          'Doações em vida, com ou sem reserva de usufruto, observadas as regras de colação e os limites legais.',
          'Estruturas societárias patrimoniais, quando compatíveis com a natureza dos bens e com os objetivos da família.',
          'Acordos de sócios e protocolos familiares, que estabelecem regras de gestão, de ingresso de herdeiros e de resolução de divergências.',
          'Seguros e previdência privada, avaliados em conjunto com a estratégia sucessória.',
        ],
      },
      {
        type: 'p',
        text: 'Nenhum instrumento é adequado para todos os casos. A escolha depende da composição do patrimônio, da dinâmica familiar, dos regimes de bens envolvidos e dos efeitos tributários de cada alternativa.',
      },
      { type: 'h3', text: 'Atenção ao cenário tributário' },
      {
        type: 'p',
        text: 'A Emenda Constitucional nº 132/2023 também alcançou o Imposto sobre Transmissão Causa Mortis e Doação (ITCMD), determinando, entre outros pontos, a progressividade de suas alíquotas em razão do valor do quinhão, do legado ou da doação. Como a cobrança é disciplinada por leis estaduais, é indispensável examinar a legislação do estado competente antes de qualquer decisão.',
      },
      { type: 'h3', text: 'Governança como elemento de continuidade' },
      {
        type: 'p',
        text: 'Mais do que documentos, a governança familiar envolve diálogo, regras claras e revisão periódica. Mudanças patrimoniais, casamentos, nascimentos e alterações legislativas podem exigir ajustes — por isso, o planejamento deve ser entendido como um processo contínuo, e não como um ato isolado.',
      },
    ],
    references: [
      {
        label: 'Código Civil — Lei nº 10.406, de 10 de janeiro de 2002',
        url: 'https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm',
      },
      {
        label: 'Emenda Constitucional nº 132, de 20 de dezembro de 2023',
        url: 'https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc132.htm',
      },
    ],
  },
  {
    slug: 'gestao-de-passivos-trabalhistas',
    category: 'Trabalhista',
    title: 'Passivos trabalhistas: como a prevenção protege a empresa e as relações de trabalho',
    excerpt:
      'Passivos raramente surgem de um único evento: resultam de práticas repetidas ao longo do tempo. Diagnóstico, políticas claras e documentação consistente são os pilares da prevenção.',
    publishedAt: '2026-10-08',
    author: EDITORIAL,
    body: [
      {
        type: 'p',
        text: 'Passivos trabalhistas raramente surgem de um único evento. Em geral, resultam de práticas repetidas ao longo do tempo — controles de jornada inconsistentes, enquadramentos inadequados, documentação incompleta — que se acumulam silenciosamente até se transformarem em demandas judiciais ou autuações.',
      },
      { type: 'h3', text: 'O tempo como fator de risco' },
      {
        type: 'p',
        text: 'A Constituição Federal estabelece que créditos resultantes das relações de trabalho podem ser reclamados quanto aos últimos cinco anos, até o limite de dois anos após a extinção do contrato (art. 7º, XXIX). Na prática, irregularidades mantidas por longos períodos tendem a gerar exposição proporcionalmente maior.',
      },
      { type: 'h3', text: 'Pilares de uma gestão preventiva' },
      {
        type: 'list',
        items: [
          'Diagnóstico periódico das práticas trabalhistas, com amostragem de contratos, controles e pagamentos.',
          'Políticas internas claras sobre jornada, banco de horas, trabalho remoto, conduta e canais de denúncia.',
          'Orientação de lideranças, que estão na linha de frente da gestão de pessoas.',
          'Documentação consistente e alinhada à realidade da relação de trabalho.',
          'Integração entre jurídico, recursos humanos e contabilidade, inclusive quanto às informações prestadas ao eSocial.',
        ],
      },
      { type: 'h3', text: 'Negociação e segurança jurídica' },
      {
        type: 'p',
        text: 'A Lei nº 13.467/2017 ampliou o espaço da negociação coletiva e individual em diversos temas. Esses instrumentos podem trazer segurança e flexibilidade, desde que utilizados dentro dos limites legais e constitucionais e com redação cuidadosa.',
      },
      { type: 'h3', text: 'Quando a demanda já existe' },
      {
        type: 'p',
        text: 'Diante de reclamações trabalhistas, a análise estratégica de cada caso permite avaliar riscos, provas disponíveis e a conveniência de acordos. Ao mesmo tempo, cada processo oferece informações valiosas sobre práticas que precisam ser corrigidas para evitar novas demandas.',
      },
    ],
    references: [
      {
        label: 'Constituição da República Federativa do Brasil de 1988 — art. 7º, XXIX',
        url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm',
      },
      {
        label: 'Consolidação das Leis do Trabalho — Decreto-Lei nº 5.452/1943',
        url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm',
      },
      {
        label: 'Lei nº 13.467, de 13 de julho de 2017',
        url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/lei/l13467.htm',
      },
    ],
  },
  {
    slug: 'lgpd-governanca-de-dados',
    category: 'Proteção de Dados',
    title: 'LGPD na prática: governança de dados como parte da estratégia do negócio',
    excerpt:
      'Adequar-se à LGPD não é produzir documentos uma única vez. Bases legais, direitos dos titulares e resposta a incidentes exigem um programa contínuo de governança.',
    publishedAt: '2026-09-16',
    author: EDITORIAL,
    body: [
      {
        type: 'p',
        text: 'Em vigor desde 2020, a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018) consolidou um novo padrão de responsabilidade para empresas e organizações que tratam dados de clientes, colaboradores, fornecedores e parceiros. Mais do que um conjunto de documentos, a adequação à LGPD exige governança contínua.',
      },
      { type: 'h3', text: 'Fundamentos que orientam a adequação' },
      {
        type: 'list',
        items: [
          'Bases legais: todo tratamento de dados pessoais deve estar amparado em uma das hipóteses previstas na lei, como o consentimento, a execução de contrato, o cumprimento de obrigação legal ou o legítimo interesse.',
          'Princípios: finalidade, adequação, necessidade, transparência e segurança, entre outros, orientam cada etapa do tratamento.',
          'Direitos dos titulares: acesso, correção, eliminação e portabilidade, entre outros, devem ser atendidos por meio de procedimentos estruturados.',
          'Encarregado: a organização deve indicar um encarregado pelo tratamento de dados pessoais, ressalvadas as hipóteses de dispensa previstas em regulamentação da ANPD.',
        ],
      },
      { type: 'h3', text: 'Incidentes de segurança exigem resposta rápida' },
      {
        type: 'p',
        text: 'A Resolução CD/ANPD nº 15/2024 regulamentou a comunicação de incidentes de segurança. Quando o incidente puder acarretar risco ou dano relevante aos titulares, a comunicação à Autoridade Nacional de Proteção de Dados e aos titulares deve ocorrer, em regra, no prazo de três dias úteis contados do conhecimento de que o incidente afetou dados pessoais. Por isso, planos de resposta a incidentes precisam estar definidos antes que algo aconteça.',
      },
      { type: 'h3', text: 'Sanções e reputação' },
      {
        type: 'p',
        text: 'A LGPD prevê sanções administrativas que vão da advertência à multa de até 2% do faturamento, limitada a R$ 50 milhões por infração, além de medidas como a publicização da infração. Em muitos casos, porém, o impacto reputacional e a perda de confiança de clientes e parceiros superam o efeito financeiro direto.',
      },
      { type: 'h3', text: 'Um programa, não um projeto' },
      {
        type: 'p',
        text: 'A adequação eficaz começa pelo mapeamento dos dados tratados e segue com políticas, contratos, treinamentos e controles de segurança proporcionais aos riscos. Como novos produtos, fornecedores e tecnologias surgem constantemente, o programa de privacidade deve ser revisado periodicamente.',
      },
    ],
    references: [
      {
        label: 'Lei Geral de Proteção de Dados Pessoais — Lei nº 13.709, de 14 de agosto de 2018',
        url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm',
      },
      { label: 'Resolução CD/ANPD nº 15, de 24 de abril de 2024 — Regulamento de Comunicação de Incidente de Segurança' },
    ],
  },
  {
    slug: 'estruturacao-societaria',
    category: 'Societário',
    title: 'Estruturação societária: escolhas iniciais que definem o futuro da empresa',
    excerpt:
      'O tipo societário, o contrato social e o acordo de sócios influenciam governança, responsabilidade, captação e sucessão. Escolhas apressadas costumam cobrar seu preço mais tarde.',
    publishedAt: '2026-08-27',
    author: EDITORIAL,
    body: [
      {
        type: 'p',
        text: 'A forma como uma empresa é estruturada juridicamente influencia sua governança, a responsabilidade de sócios e administradores, a captação de recursos, a entrada de novos parceiros e até a sucessão. Ainda assim, essas escolhas costumam ser feitas às pressas, no momento da constituição, e raramente são revisitadas.',
      },
      { type: 'h3', text: 'Tipos societários e seus reflexos' },
      {
        type: 'p',
        text: 'A sociedade limitada, disciplinada pelo Código Civil, segue como o modelo mais utilizado no país — inclusive em sua forma unipessoal, admitida a partir da Lei nº 13.874/2019. A sociedade anônima, regida pela Lei nº 6.404/1976, oferece instrumentos mais robustos de governança e de captação, com exigências proporcionalmente maiores. Com a Lei nº 14.195/2021, as antigas EIRELIs foram transformadas em sociedades limitadas unipessoais.',
      },
      { type: 'h3', text: 'O contrato social não resolve tudo' },
      {
        type: 'p',
        text: 'O contrato ou estatuto social estabelece as regras gerais, mas é no acordo de sócios que muitas questões sensíveis encontram tratamento adequado:',
      },
      {
        type: 'list',
        items: [
          'Regras de entrada e saída de sócios, incluindo direitos de preferência e mecanismos de venda conjunta.',
          'Critérios de avaliação de participações em caso de retirada, exclusão ou falecimento.',
          'Matérias que exigem quóruns qualificados de aprovação.',
          'Política de distribuição de resultados e de reinvestimento.',
          'Mecanismos de solução de impasses e de conflitos, como mediação e arbitragem.',
        ],
      },
      { type: 'h3', text: 'Reorganizações exigem planejamento' },
      {
        type: 'p',
        text: 'Fusões, cisões, incorporações e a criação de holdings podem trazer eficiência e organização, mas envolvem efeitos societários, tributários, trabalhistas e contratuais que precisam ser analisados de forma integrada. A pressa costuma ser a principal fonte de riscos nessas operações.',
      },
      {
        type: 'quote',
        text: 'Revisar periodicamente a estrutura societária — especialmente em momentos de crescimento, de entrada de investidores ou de transição de gestão — é uma forma de manter a arquitetura jurídica da empresa alinhada aos seus objetivos.',
      },
    ],
    references: [
      {
        label: 'Código Civil — Lei nº 10.406, de 10 de janeiro de 2002',
        url: 'https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm',
      },
      {
        label: 'Lei das Sociedades por Ações — Lei nº 6.404, de 15 de dezembro de 1976',
        url: 'https://www.planalto.gov.br/ccivil_03/leis/l6404consol.htm',
      },
      {
        label: 'Lei nº 13.874, de 20 de setembro de 2019',
        url: 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2019/lei/l13874.htm',
      },
      {
        label: 'Lei nº 14.195, de 26 de agosto de 2021',
        url: 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14195.htm',
      },
    ],
  },
  {
    slug: 'seguranca-juridica-operacoes-imobiliarias',
    category: 'Imobiliário',
    title: 'Segurança jurídica em operações imobiliárias: o que verificar antes de assinar',
    excerpt:
      'A due diligence imobiliária é uma das etapas mais importantes da operação — e não uma formalidade. Matrícula, certidões, contrato e registro merecem análise cuidadosa.',
    publishedAt: '2026-08-06',
    author: EDITORIAL,
    body: [
      {
        type: 'p',
        text: 'A aquisição de um imóvel costuma envolver valores expressivos e expectativas de longo prazo. Por isso, a análise jurídica prévia — conhecida como due diligence imobiliária — é uma das etapas mais importantes da operação, ainda que muitas vezes seja tratada como mera formalidade.',
      },
      { type: 'h3', text: 'A matrícula como ponto de partida' },
      {
        type: 'p',
        text: 'A matrícula do imóvel, mantida no Cartório de Registro de Imóveis competente, reúne o histórico de titularidade, ônus, gravames e averbações. A Lei nº 13.097/2015 reforçou o chamado princípio da concentração dos atos na matrícula, valorizando a confiança nas informações registradas — o que torna ainda mais relevante a análise cuidadosa de seu conteúdo.',
      },
      { type: 'h3', text: 'Verificações recomendadas' },
      {
        type: 'list',
        items: [
          'Certidão atualizada da matrícula, com inteiro teor e ônus reais.',
          'Certidões pessoais dos vendedores, incluindo distribuições cíveis, fiscais e trabalhistas, conforme o caso.',
          'Regularidade fiscal do imóvel, como IPTU e, quando aplicável, débitos condominiais.',
          'Compatibilidade entre a situação de fato e a registrada, incluindo área, construções e averbações.',
          'Regularidade urbanística e ambiental, especialmente em imóveis comerciais, rurais ou destinados a empreendimentos.',
        ],
      },
      { type: 'h3', text: 'Contratos e garantias' },
      {
        type: 'p',
        text: 'O contrato deve refletir com precisão as condições negociadas: preço, forma de pagamento, prazos, responsabilidade por débitos, condições de entrega e consequências do inadimplemento. Em operações financiadas ou com pagamento parcelado, a escolha da garantia — como a alienação fiduciária, disciplinada pela Lei nº 9.514/1997 e alterada pelo Marco Legal das Garantias (Lei nº 14.711/2023) — tem impacto direto na segurança das partes.',
      },
      { type: 'h3', text: 'Registro: a etapa que conclui a operação' },
      {
        type: 'p',
        text: 'No sistema brasileiro, a propriedade imobiliária se transfere com o registro do título no Cartório de Registro de Imóveis. Até lá, o comprador pode estar exposto a riscos relevantes. A Lei nº 14.382/2022, que instituiu o Sistema Eletrônico dos Registros Públicos (SERP), trouxe avanços na digitalização desses procedimentos, mas a atenção aos prazos e às exigências registrais continua essencial.',
      },
    ],
    references: [
      {
        label: 'Lei nº 13.097, de 19 de janeiro de 2015',
        url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13097.htm',
      },
      {
        label: 'Lei nº 9.514, de 20 de novembro de 1997',
        url: 'https://www.planalto.gov.br/ccivil_03/leis/l9514.htm',
      },
      {
        label: 'Lei nº 14.711, de 30 de outubro de 2023 — Marco Legal das Garantias',
        url: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14711.htm',
      },
      {
        label: 'Lei nº 14.382, de 27 de junho de 2022',
        url: 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2022/lei/l14382.htm',
      },
    ],
  },
]

/* --------------------------------------------------------------------------
 * Perguntas frequentes
 * ------------------------------------------------------------------------ */
const faq: FaqItem[] = [
  {
    question: 'Como funciona o primeiro contato?',
    answer:
      'O primeiro contato pode ser iniciado pelo Concierge Jurídico deste site, que organiza informações básicas em uma mensagem destinada ao canal oficial do escritório. A partir dela, a equipe retorna para compreender a natureza da demanda e, se for o caso, agendar uma consulta. O primeiro contato não configura contratação nem aceitação automática do caso.',
  },
  {
    question: 'Quais informações são necessárias para uma análise inicial?',
    answer:
      'Para o primeiro contato bastam dados de identificação, a área de interesse e uma visão geral do contexto. Documentos e detalhes sensíveis devem ser compartilhados apenas na consulta, por canais adequados e após orientação da equipe.',
  },
  {
    question: 'O escritório atende empresas e pessoas físicas?',
    answer:
      'Sim. A atuação contempla pessoas físicas, empresas e representantes de organizações, com abordagem adaptada à natureza e à complexidade de cada demanda.',
  },
  {
    question: 'Como funciona o acompanhamento jurídico?',
    answer:
      'Após a contratação, formalizada por contrato escrito, o acompanhamento é conduzido com comunicação periódica sobre andamentos, prazos e próximos passos. A forma e a frequência dos contatos são definidas de acordo com cada caso.',
  },
  {
    question: 'Quais áreas de atuação estão disponíveis?',
    answer: `${practiceAreas.map((area) => area.title).join(', ').replace(/, ([^,]*)$/, ' e $1')}. A descrição de cada área está disponível na seção Áreas de Atuação.`,
  },
  {
    question: 'Os honorários são informados pelo site?',
    answer:
      'Não. Os honorários são definidos após a análise da demanda, considerando sua complexidade e o trabalho envolvido, e formalizados em contrato escrito, observadas as normas éticas da advocacia e a tabela de honorários da seccional da OAB.',
  },
  {
    question: 'Posso enviar documentos pelo site ou pelo WhatsApp?',
    answer:
      'Recomendamos que não. O site não recebe arquivos, e a triagem inicial deve conter apenas informações gerais. Documentos e relatos detalhados devem ser compartilhados somente após orientação da equipe, por canais adequados ao sigilo profissional.',
  },
  {
    question: 'A triagem garante que o caso será aceito?',
    answer:
      'Não. A triagem apenas organiza o primeiro contato. A aceitação de qualquer demanda depende de análise prévia — inclusive quanto a eventuais conflitos de interesse — e da formalização por contrato.',
  },
]

/* --------------------------------------------------------------------------
 * Configuração completa
 * ------------------------------------------------------------------------ */
export const firmData: FirmData = {
  isDemo: true,

  name: FIRM_NAME,
  fullName: `${FIRM_NAME} — Advocacia Estratégica`,
  shortName: 'V&A',
  tagline: 'Advocacia Estratégica',
  description:
    'Escritório dedicado à advocacia estratégica, preventiva e contenciosa para pessoas e organizações, com análise criteriosa, gestão de riscos e soluções juridicamente consistentes.',
  monogram: { first: 'V', second: 'A' },

  /* PENDENTE: preencha com os dados reais da sociedade de advogados. */
  registration: {
    legalName: '',
    oabSociety: '',
    cnpj: '',
    responsibleLawyer: '',
  },

  /* PENDENTE: preencha com os contatos oficiais. Campos vazios não geram links. */
  contact: {
    address: {
      street: '',
      complement: '',
      district: '',
      city: '',
      state: '',
      zip: '',
      mapsUrl: '',
    },
    phone: '',
    whatsapp: '',
    email: '',
    hours: '',
  },

  /* PENDENTE: informe as URLs completas. Redes sem URL não são exibidas. */
  social: [
    { label: 'LinkedIn', url: '' },
    { label: 'Instagram', url: '' },
  ],

  hero: {
    eyebrow: 'Advocacia Estratégica',
    titleLines: ['Estratégia jurídica', 'para decisões que', 'definem o futuro.'],
    emphasis: 'definem',
    lead: 'Atuação jurídica estratégica, orientada à prevenção de riscos, à proteção de interesses e à construção de soluções consistentes para pessoas e organizações.',
    primaryCta: 'Agendar uma Consulta Estratégica',
    secondaryCta: 'Conheça Nossa Atuação',
    captions: ['Pessoas & Organizações', 'Consultivo · Preventivo · Contencioso', 'Análise individualizada'],
  },

  institutional: {
    /* Trechos entre *asteriscos* recebem o itálico editorial. */
    statement:
      'Acreditamos que a advocacia de excelência começa *antes do conflito:* na leitura atenta do contexto, na antecipação de riscos e na construção de decisões que *resistem ao tempo.*',
    paragraphs: [
      'Cada demanda é examinada a partir de seu contexto econômico, pessoal e institucional, para que a estratégia adotada seja coerente com os objetivos de quem busca orientação.',
      'A atuação é consultiva, preventiva e contenciosa, conduzida com comunicação clara e responsabilidade técnica em cada etapa.',
    ],
    pillars: [
      { title: 'Antecipação de riscos', description: 'Identificar fragilidades antes que se convertam em litígios.' },
      { title: 'Inteligência jurídica', description: 'Estudo técnico da legislação e dos precedentes aplicáveis a cada caso.' },
      { title: 'Visão estratégica', description: 'Soluções alinhadas aos objetivos pessoais e empresariais envolvidos.' },
      { title: 'Segurança nas decisões', description: 'Cenários e riscos apresentados com clareza, para decisões informadas.' },
      { title: 'Atuação preventiva', description: 'Estruturas, contratos e práticas desenhados para reduzir exposição.' },
      { title: 'Soluções consistentes', description: 'Fundamentação sólida em cada orientação, negociação ou medida judicial.' },
    ],
  },

  practiceAreas,

  differentials: [
    {
      title: 'Análise individualizada',
      description:
        'Cada caso é examinado em suas particularidades. Problemas que não são padronizados não recebem respostas padronizadas.',
    },
    {
      title: 'Estratégia jurídica',
      description:
        'Antes de agir, definimos objetivos, cenários e riscos, para que cada medida tenha propósito dentro de um plano coerente.',
    },
    {
      title: 'Comunicação transparente',
      description:
        'Informações claras sobre andamentos, possibilidades e limites, em linguagem acessível e sem promessas de resultado.',
    },
    {
      title: 'Visão multidisciplinar',
      description:
        'Questões empresariais, tributárias, trabalhistas e patrimoniais analisadas de forma integrada, quando o caso exige.',
    },
    {
      title: 'Gestão de riscos',
      description: 'Identificação, priorização e acompanhamento dos riscos jurídicos relevantes em cada relação.',
    },
    {
      title: 'Acompanhamento responsável',
      description:
        'Presença ao longo de toda a demanda, com atenção a prazos, mudanças normativas e novas necessidades.',
    },
  ],

  methodology: {
    title: 'Arquitetura de Defesa & Estratégia',
    intro:
      'Um método em quatro etapas, aplicado com a flexibilidade que cada demanda exige — do primeiro diagnóstico ao acompanhamento contínuo.',
    steps: [
      {
        index: '01',
        title: 'Diagnóstico & Análise de Risco',
        description:
          'Compreensão do contexto, levantamento das informações pertinentes e identificação das questões jurídicas relevantes.',
        activities: ['Escuta qualificada', 'Levantamento documental', 'Mapa de riscos'],
      },
      {
        index: '02',
        title: 'Estruturação da Estratégia',
        description: 'Avaliação dos caminhos juridicamente possíveis e definição de uma abordagem fundamentada.',
        activities: ['Avaliação de cenários', 'Definição de objetivos', 'Plano de ação'],
      },
      {
        index: '03',
        title: 'Atuação Jurídica',
        description:
          'Condução consultiva, preventiva, negocial ou contenciosa, conforme a natureza da demanda.',
        activities: ['Consultoria', 'Negociação', 'Medidas administrativas e judiciais'],
      },
      {
        index: '04',
        title: 'Acompanhamento & Governança',
        description: 'Monitoramento das medidas adotadas e avaliação contínua de riscos e necessidades.',
        activities: ['Monitoramento contínuo', 'Relatórios de andamento', 'Revisão de riscos'],
      },
    ],
  },

  /* PENDENTE: perfis demonstrativos. Substitua pelos dados reais dos profissionais.
     Não preencha nomes, inscrições na OAB ou formação sem informação verdadeira. */
  partners: [
    {
      id: 'socio-1',
      name: '',
      role: 'Sócio(a) Fundador(a)',
      oab: '',
      education: [],
      specializations: [],
      areas: ['empresarial', 'tributario'],
      bio: '',
      photo: '',
      photoAlt: '',
      email: '',
      linkedin: '',
    },
    {
      id: 'socio-2',
      name: '',
      role: 'Sócio(a) Fundador(a)',
      oab: '',
      education: [],
      specializations: [],
      areas: ['contencioso', 'imobiliario'],
      bio: '',
      photo: '',
      photoAlt: '',
      email: '',
      linkedin: '',
    },
    {
      id: 'associado-1',
      name: '',
      role: 'Advogado(a) Associado(a)',
      oab: '',
      education: [],
      specializations: [],
      areas: ['trabalhista', 'digital'],
      bio: '',
      photo: '',
      photoAlt: '',
      email: '',
      linkedin: '',
    },
  ],

  articles,
  faq,

  concierge: {
    profiles: [
      { id: 'pf', label: 'Pessoa Física', description: 'Demandas pessoais, familiares ou patrimoniais.' },
      { id: 'pj', label: 'Empresa', description: 'Demandas da própria empresa, em nome do negócio.' },
      {
        id: 'rep',
        label: 'Representante de organização',
        description: 'Contato em nome de associação, grupo ou instituição.',
      },
    ],
    urgencies: [
      { id: 'preventiva', label: 'Orientação preventiva', description: 'Sem prazo definido.' },
      { id: 'breve', label: 'Necessidade próxima', description: 'Gostaria de conversar nos próximos dias.' },
      { id: 'prazo', label: 'Há um prazo em curso', description: 'Existe prazo ou situação que exige atenção imediata.' },
    ],
    contactTimes: [
      { id: 'manha', label: 'Manhã' },
      { id: 'tarde', label: 'Tarde' },
      { id: 'fim-do-dia', label: 'Fim do dia' },
      { id: 'qualquer', label: 'Qualquer horário' },
    ],
  },

  finalCta: {
    title: 'Decisões relevantes exigem estratégia à altura.',
    lead: 'Conheça uma abordagem jurídica pautada pela análise criteriosa, pela prevenção de riscos e pela construção de soluções consistentes.',
    cta: 'Iniciar Conversa',
  },

  legal: {
    informativeNotice:
      'As informações deste site têm caráter exclusivamente informativo, não constituem consultoria ou parecer jurídico e não substituem a análise individualizada de cada caso. O envio de mensagens não estabelece relação cliente-advogado.',
    privacyUpdatedAt: '2026-12-06',
    hostingProvider: 'GitHub Pages (GitHub, Inc.)',
    hostingPrivacyUrl: 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',
    /* PENDENTE: encarregado pelo tratamento de dados pessoais (LGPD, art. 41). */
    dpoName: '',
    dpoEmail: '',
  },

  seo: {
    title: `${FIRM_NAME} — Advocacia Estratégica`,
    description:
      'Advocacia estratégica em Direito Empresarial, Tributário, Contencioso Cível, Trabalhista, Imobiliário e Proteção de Dados, com foco em prevenção de riscos e soluções consistentes.',
    /* PENDENTE: URL pública definitiva, com barra final. No GitHub Actions ela é definida automaticamente. */
    siteUrl: '',
    ogImage: 'og-image.png',
    ogImageAlt: `Monograma ${FIRM_NAME} sobre fundo escuro com linhas arquitetônicas douradas`,
    locale: 'pt_BR',
    themeColor: '#080A0F',
    keywords: [
      'advocacia estratégica',
      'direito empresarial',
      'planejamento tributário',
      'reforma tributária',
      'contencioso cível',
      'direito trabalhista',
      'direito imobiliário',
      'LGPD',
    ],
  },
}

/* --------------------------------------------------------------------------
 * Utilitários de leitura
 * ------------------------------------------------------------------------ */
export const isFilled = (value: string | undefined | null): value is string =>
  typeof value === 'string' && value.trim().length > 0

export const getPracticeArea = (id: string) => practiceAreas.find((area) => area.id === id)

export const getArticle = (slug: string) => articles.find((article) => article.slug === slug)
