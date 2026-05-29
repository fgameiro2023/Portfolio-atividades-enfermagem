import { FormacaoEntry } from './types';

export const INITIAL_FORMACAO_ENTRIES: FormacaoEntry[] = [
  {
    id: 'f-1',
    role: 'formando',
    title: 'Suporte Avançado de Vida (SAV)',
    date: '2026-02-15',
    startTime: '09:00',
    endTime: '17:00',
    hours: 8,
    location: 'Centro de Formação - Hospital de Santa Maria, Lisboa',
    description: 'Atualização teórica e prática com simulação de cenários de paragem cardiorrespiratória de acordo com as diretrizes do ERC. Treino de liderança de equipas e abordagem sistemática de acordo com o algoritmo de SAV.',
    hasCertificate: 'yes',
    certificateRef: 'N/REF SAV-2026/042-HSM',
    clinicalDiary: 'Durante os cenários simulados, refleti muito sobre a coordenação interprofissional. Assumir a liderança num dos casos foi desafiante, mas revelou a importância extrema da comunicação em circuito fechado ("closed-loop"). Consegui gerir a equipa para garantir ciclos de compressão de alta qualidade e ventilação adequada, aplicando a desfibrilhação assim que indicada. A simulação fortaleceu a minha confiança prática sob pressão extrema.',
    specialty: 'Formando',
    createdAt: new Date('2026-02-15T18:00:00Z').toISOString()
  },
  {
    id: 'f-2',
    role: 'formando',
    title: 'Ventilação Mecânica Invasiva e Cuidados ao Doente Crítico',
    date: '2026-04-10',
    startTime: '14:00',
    endTime: '20:00',
    hours: 6,
    location: 'Auditório Principal - Hospital de São João, Porto',
    description: 'Sessão sobre regulação de parâmetros ventilatórios, modos controlados por pressão e volume, e deteção precoce de assincronias doente-ventilador.',
    hasCertificate: 'pending',
    certificateRef: '',
    clinicalDiary: 'O foco clínico deste diário foca-se na interpretação de curvas no ecrã do ventilador. Consegui cruzar a teoria com a prática de analisar a "auto-PEEP" e perceber uma assincronia de fluxo num dos doentes graves da minha ala no dia seguinte. Esta formação permitiu-me colaborar de forma ativa com a equipa médica na alteração de parâmetros do protocolo de desmame ventilatório, verificando-se melhoria evidente nos índices de oxigenação.',
    specialty: 'Formador na Ucirn',
    createdAt: new Date('2026-04-10T21:00:00Z').toISOString()
  },
  {
    id: 'f-3',
    role: 'formador',
    title: 'Punção Venosa Ecoguiada e Acessos Vasculares',
    date: '2026-03-22',
    startTime: '08:30',
    endTime: '12:30',
    hours: 4,
    location: 'Serviço de Cuidados Intensivos Médicos - ULS Coimbra',
    description: 'Instrução prática e tutorial à cabeceira do doente sobre a técnica de punção venosa periférica assistida por ecografia. Direcionado para enfermeiros juniores e estagiários.',
    hasCertificate: 'yes',
    certificateRef: 'Decl. Formador SCI-CHUC/3342/2026',
    clinicalDiary: 'Como formador, apercebi-me do receio dos profissionais na alteração do paradigma tátil (palpação) para o paradigma visual (ecografia). Dediquei a primeira hora ao correto alinhamento no eixo curto e eixo longo do vaso e à coordenação olho-mão. É imensamente gratificante observar o momento de "clique" quando um formando consegue a primeira inserção limpa usando o transdutor. Esta experiência melhora as minhas competências de mentoria e pedagogia clínica.',
    specialty: 'Formador Gaside',
    createdAt: new Date('2026-03-22T13:30:00Z').toISOString()
  },
  {
    id: 'f-4',
    role: 'formando',
    title: 'Tratamento Avançado de Feridas Complexas e Compressão',
    date: '2026-01-20',
    startTime: '09:00',
    endTime: '13:00',
    hours: 4,
    location: 'ACES Douro - Centro de Saúde de Vila Real',
    description: 'Workshop de avaliação de úlceras vasculares, seleção de pensos biológicos/hidrocolóides e técnica de aplicação de ligaduras de compressão multicamadas.',
    hasCertificate: 'yes',
    certificateRef: 'Cert_FER1/2026-ACES12',
    clinicalDiary: 'Senti que o workshop atualizou com base em evidência científica as nossas práticas comuns, por vezes rotineiras. Discutimos a importância do desbridamento autolítico versus cortante. No meu diário clínico, registo a aplicação direta da ligadura multicamada em dois utentes idosos com úlcera venosa crónica nesta semana; um deles referiu redução imediata da queixa de dor e estase.',
    specialty: 'Formando formação em serviço',
    createdAt: new Date('2026-01-20T14:45:00Z').toISOString()
  },
  {
    id: 'f-5',
    role: 'formador',
    title: 'Segurança do Doente e Identificação de Erros de Terapêutica',
    date: '2026-05-18',
    startTime: '10:00',
    endTime: '13:00',
    hours: 3,
    location: 'Serviço de Medicina Interna - Centro Hospitalar de Setúbal',
    description: 'Formação em serviço sobre o protocolo internacional de administração segura de terapêutica (os "Cincos Certos" expandidos para os dez certificados) e notificações de incidentes no sistema NOTIFICA.',
    hasCertificate: 'pending',
    certificateRef: '',
    clinicalDiary: 'Organizei esta formação devido a desvios ligeiros detetados nas auditorias internas. O debate centrou-se na "cultura não punitiva" de segurança. Os formandos partilharam dilemas reais sobre a pressões de racionamento de tempo e distração frequente durante a preparação da medicação. Focámos em estratégias práticas como zonas de "silêncio instrucional" perto do armário de medicação. A aceitação foi excelente e o Serviço já está a implementar coletes vermelhos de sinalização para preparação calma de fármacos.',
    specialty: 'Grupo trab. Ucirn',
    createdAt: new Date('2026-05-18T14:00:00Z').toISOString()
  }
];

export const NURSING_SPECIALTIES = [
  'Formador Gaside',
  'Formador na Ucirn',
  'Formando',
  'Formando formação em serviço',
  'Pessoal Ucirn',
  'Grupo trab. Ucirn',
  'Grupo investigadores',
  'Gaside',
  'Poster',
  'Comunicação',
  'Capitulo de Livro',
  'Publicação resumo',
  'Livro de resumos',
  'outros'
];

export const PORTUGUESE_LOCATIONS = [
  'Hospital de Santa Maria, Lisboa',
  'Hospital de São João, Porto',
  'ULS Coimbra',
  'Hospital de Santo António, Porto',
  'Hospital Amadora-Sintra',
  'Hospital de Braga',
  'Hospital de Évora',
  'ACES Grande Porto VII - Gaia',
  'ACES Lisboa Norte',
  'Formação Online (E-Learning / Webinar)',
  'Outro Serviço / Unidade de Saúde',
  'Outro'
];
