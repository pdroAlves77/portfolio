import type { Locale } from '../lib/i18n';

interface ProjectCopy {
  title: string;
  category: string;
  status: string;
  description: string;
  features: readonly string[];
  visualAlt: string;
  visualLabel: string;
}
interface ProjectDefinition {
  slug: string;
  stage: 'mvp' | 'planned';
  stack: readonly string[];
  visual: string;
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
        description: 'A bath appointment schedule for a pet shop. Pick a day, book a time and see which slots are already taken. The prototype saves appointments in the browser.',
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
    slug: 'payment-processing', stage: 'planned', stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker'],
    visual: '/projects/payment-processing.svg',
    copy: {
      en: {
        title: 'Payment Processing Platform', category: 'Backend / Financial systems', status: 'Planned project',
        description: 'If a payment request arrives twice, how do you make sure the customer is charged only once? This planned Java and Spring Boot project explores that question with a simulated payment provider; it won’t process real money.',
        features: ['Payment lifecycle, ledger and transactional consistency', 'Idempotent requests, concurrent operations and failure recovery', 'Verified webhooks, reconciliation and automated integration tests'],
        visualAlt: 'Illustrative architecture of a payment API, payment provider, ledger and webhook processing', visualLabel: 'Architecture concept · Planned capabilities',
      },
      'pt-BR': {
        title: 'Payment Processing Platform', category: 'Backend / Sistemas financeiros', status: 'Projeto planejado',
        description: 'Se o mesmo pedido de pagamento chegar duas vezes, como garantir que o cliente só seja cobrado uma vez? Este projeto planejado em Java e Spring Boot explora essa questão com um provedor simulado, sem processar dinheiro real.',
        features: ['Ciclo de pagamentos, livro-razão e consistência transacional', 'Requisições idempotentes, concorrência e recuperação de falhas', 'Webhooks verificados, conciliação e testes automatizados de integração'],
        visualAlt: 'Arquitetura ilustrativa de uma API de pagamentos, provedor, livro-razão e webhooks', visualLabel: 'Conceito de arquitetura · Funcionalidades planejadas',
      },
    },
  },
  {
    slug: 'enterprise-ai-copilot', stage: 'planned', stack: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'LangGraph', 'n8n'],
    visual: '/projects/enterprise-ai-copilot.svg',
    copy: {
      en: {
        title: 'Enterprise AI Copilot', category: 'Applied AI / Enterprise integration', status: 'Planned project',
        description: 'A planned AI assistant for operational teams, designed to connect company knowledge and business APIs, answer questions with sources and help with approved workflows.',
        features: ['Document ingestion and retrieval with traceable source citations', 'Tool-connected agents with permission checks and human approval', 'Configurable customer integrations, evaluation and execution tracing'],
        visualAlt: 'Illustrative architecture of an enterprise AI assistant with document retrieval, API tools and human approval', visualLabel: 'Architecture concept · Planned capabilities',
      },
      'pt-BR': {
        title: 'Enterprise AI Copilot', category: 'IA aplicada / Integrações corporativas', status: 'Projeto planejado',
        description: 'Assistente de IA planejado para equipes operacionais, com a proposta de conectar conhecimento corporativo e APIs de negócio, responder com fontes e auxiliar em fluxos autorizados.',
        features: ['Ingestão e recuperação de documentos com citações rastreáveis', 'Agentes conectados a ferramentas, permissões e aprovação humana', 'Integrações configuráveis por cliente, avaliação e rastreabilidade das execuções'],
        visualAlt: 'Arquitetura ilustrativa de um assistente de IA com recuperação de documentos, APIs e aprovação humana', visualLabel: 'Conceito de arquitetura · Funcionalidades planejadas',
      },
    },
  },
];

export function getProjects(locale: Locale): readonly Project[] {
  return projectDefinitions.map(({ copy, ...project }) => ({
    ...project,
    ...copy[locale],
    visual: locale === 'pt-BR' ? project.visual.replace(/\.svg$/, '-pt.svg') : project.visual,
  }));
}
