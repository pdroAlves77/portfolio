import type { Locale } from '../lib/i18n';

interface ProjectCopy {
  title: string;
  category: string;
  status: string;
  description: string;
  features?: readonly string[];
  visualAlt: string;
  visualLabel: string;
}
interface ProjectDefinition {
  slug: string;
  stage: 'mvp' | 'planned' | 'demo';
  stack: readonly string[];
  localBackendStack?: readonly string[];
  visual: string;
  demoUrl?: string;
  repository?: string;
  copy: Record<Locale, ProjectCopy>;
}
export type Project = Omit<ProjectDefinition, 'copy'> & ProjectCopy;

export const projectDefinitions: readonly ProjectDefinition[] = [
  {
    slug: 'pet-scheduling', stage: 'mvp', stack: ['JavaScript', 'HTML', 'CSS'],
    visual: '/projects/pet-scheduling.svg', repository: 'https://github.com/pdroAlves77/agendamento-pet',
    copy: {
      en: {
        title: 'Pet Scheduling', category: 'Frontend / Pet shop scheduling', status: 'Prototype · Local storage',
        description: 'A booking tool for pet baths. Pick a day, book a time and see which slots are already taken. The prototype saves appointments in the browser.',
        features: ['Appointment scheduling and form validation', 'Availability and conflict checks in the same browser', 'API, authentication and PostgreSQL persistence planned'],
        visualAlt: 'Illustrative concept of a pet shop scheduling dashboard', visualLabel: 'Interface concept · Planned migration stack',
      },
      'pt-BR': {
        title: 'Pet Scheduling', category: 'Frontend / Agenda de pet shop', status: 'Protótipo · Armazenamento local',
        description: 'Uma agenda de banhos para pet shop. Dá pra escolher um dia, agendar um horário e ver quais já estão ocupados. O protótipo salva os agendamentos no navegador.',
        features: ['Agendamento e validação de formulários', 'Verificação de horários e conflitos no mesmo navegador', 'API, autenticação e persistência PostgreSQL planejadas'],
        visualAlt: 'Conceito ilustrativo de um painel de agendamento para pet shop', visualLabel: 'Conceito de interface · Stack da migração planejada',
      },
    },
  },
  {
    slug: 'billing-system', stage: 'demo', stack: ['React', 'TypeScript'],
    localBackendStack: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Docker'],
    visual: '/projects/billing-system.png',
    demoUrl: 'https://billing-system-demo-xi.vercel.app/',
    repository: 'https://github.com/pdroAlves77/billing-system',
    copy: {
      en: {
        title: 'Billing System', category: 'Backend / Financial systems', status: 'Demo · In development',
        description: 'The local API saves charges in PostgreSQL and simulates payment confirmation.',
        features: [
          'Local API: validates the due date for each charge.',
          'Public demo: create and track simulated charges in the browser.',
          'Next: test Pix payment webhooks in the Asaas sandbox, including duplicate notifications.',
        ],
        visualAlt: 'One-time charge form and summary showing a simulated BRL 26.50 charge marked as pending.',
        visualLabel: 'Demo screenshot · Simulation without API calls',
      },
      'pt-BR': {
        title: 'Billing System', category: 'Backend / Sistemas financeiros', status: 'Demo · Em desenvolvimento',
        description: 'A API local salva cobranças no PostgreSQL e simula a confirmação do pagamento.',
        features: [
          'API local: valida a data de vencimento de cada cobrança.',
          'Demo pública: criação e acompanhamento de cobranças simuladas no navegador.',
          'Próximo passo: testar a confirmação de Pix via webhook no sandbox do Asaas, inclusive com notificações duplicadas.',
        ],
        visualAlt: 'Formulário de cobrança avulsa e resumo de uma cobrança fictícia de R$ 26,50 com status pendente.',
        visualLabel: 'Captura da demo · Simulação sem chamadas à API',
      },
    },
  },
  {
    slug: 'enterprise-ai-copilot', stage: 'planned', stack: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'LangGraph', 'n8n'],
    visual: '/projects/enterprise-ai-copilot.svg',
    copy: {
      en: {
        title: 'Enterprise AI Copilot', category: 'Applied AI / Enterprise integration', status: 'Planned project',
        description: 'An AI assistant for operations teams. It would search internal documents, query APIs, cite its sources when answering questions, and help with authorized tasks.',
        features: ['Document ingestion and retrieval with traceable source citations', 'Agents that use tools, check permissions, and ask for human approval.', 'Configurable customer integrations, evaluation and execution tracing'],
        visualAlt: 'Illustrative architecture of an enterprise AI assistant with document retrieval, API tools and human approval', visualLabel: 'Architecture concept · Planned capabilities',
      },
      'pt-BR': {
        title: 'Enterprise AI Copilot', category: 'IA aplicada / Integrações corporativas', status: 'Projeto planejado',
        description: 'Assistente de IA para equipes operacionais. A ideia é consultar documentos internos e APIs, responder com fontes e ajudar em tarefas autorizadas.',
        features: ['Ingestão e recuperação de documentos com citações rastreáveis', 'Agentes que usam ferramentas, verificam permissões e pedem aprovação humana.', 'Integrações configuráveis por cliente, avaliação e rastreabilidade das execuções'],
        visualAlt: 'Arquitetura ilustrativa de um assistente de IA com recuperação de documentos, APIs e aprovação humana', visualLabel: 'Conceito de arquitetura · Funcionalidades planejadas',
      },
    },
  },
];

export function getProjects(locale: Locale): readonly Project[] {
  return projectDefinitions.map(({ copy, ...project }) => ({
    ...project,
    ...copy[locale],
    visual: locale === 'pt-BR' ? project.visual.replace(/(\.[^.]+)$/, '-pt$1') : project.visual,
  }));
}
