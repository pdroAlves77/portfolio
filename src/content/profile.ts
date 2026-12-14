import type { Locale } from '../lib/i18n';

export const profile = {
  name: 'Pedro Alves',
  handle: 'pdroalves77',
  github: 'https://github.com/pdroAlves77',
  linkedin: 'https://www.linkedin.com/in/pdroalves77/',
  company: 'Jump Label',
  professionalStack: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'HTML', 'CSS', 'Node.js', 'Python', 'MongoDB', 'PostgreSQL', 'REST APIs', 'Git', 'Design System'],
  environmentStack: ['AWS Glue', 'PySpark', 'Amazon S3', 'Amazon Redshift', 'RabbitMQ', 'Jenkins'],
} as const;

interface ProfileCopy {
  role: string;
  location: string;
  description: string;
  introduction: string;
  aboutHeading: string;
  about: readonly string[];
  experience: {
    client: string;
    title: string;
    summary: string;
    contributions: readonly string[];
    stackLabel: string;
    environmentLabel: string;
    environmentNote: string;
  };
}

export const profileCopy = {
  en: {
    role: 'Software Engineer',
    location: 'Brazil · Remote',
    description: 'Pedro Alves is a software engineer who builds tools for people sorting, filtering and editing data.',
    introduction: 'I build tools for people who spend their day sorting, filtering, and editing data.',
    aboutHeading: 'When a screen talks to an API.',
    about: [
      'I like working on what happens after someone clicks Save. Did the change go through? Which records were updated? What should the person do if something went wrong? Those are the details I think about when a screen talks to an API.',
      'In my own projects, I’m going deeper into what happens on the other side of that request.',
    ],
    experience: {
      client: 'Client / Claro',
      title: 'Software Developer',
      summary: 'I work on internal interfaces that help telecommunications teams find invoices with inconsistencies and review corrections.',
      contributions: [
        'Build filters, tables, pagination and forms for reviewing and editing records individually or in bulk.',
        'Connect interfaces to REST APIs and handle validation, loading, empty states, errors and conflicts.',
        'Build reusable React and TypeScript components with Next.js, using pagination as a reference to migrate other screens to the internal design system; resolve SSR and hydration issues.',
        'Update business-rule processing and JSON mappings in Python, investigate data with MongoDB and PostgreSQL, and use Git to manage changes alongside the team.',
      ],
      stackLabel: 'Technologies used in professional work',
      environmentLabel: 'Additional technologies in the project environment',
      environmentNote: 'Technologies present in the project’s infrastructure and data processing environment.',
    },
  },
  'pt-BR': {
    role: 'Engenheiro de Software',
    location: 'Brasil · Remoto',
    description: 'Pedro Alves é engenheiro de software e desenvolve ferramentas para quem ordena, filtra e edita dados.',
    introduction: 'Desenvolvo ferramentas pra quem passa o dia ordenando, filtrando e editando dados.',
    aboutHeading: 'Quando uma tela conversa com uma API.',
    about: [
      'Gosto de trabalhar no que acontece depois que alguém clica em Salvar. A alteração foi feita? Quais registros mudaram? O que a pessoa pode fazer se der erro? É nisso que penso quando uma tela conversa com uma API.',
      'Nos meus projetos pessoais, estou estudando o que acontece do outro lado dessa requisição.',
    ],
    experience: {
      client: 'Cliente / Claro',
      title: 'Desenvolvedor de Software',
      summary: 'Trabalho em interfaces internas que ajudam equipes de telecom a encontrar notas com inconsistências e revisar as correções.',
      contributions: [
        'Desenvolvo filtros, tabelas, paginação e formulários para revisar e editar registros individualmente ou em lote.',
        'Integro as interfaces a APIs REST e trato validações, carregamento, estados vazios, erros e conflitos.',
        'Desenvolvo componentes reutilizáveis com React, TypeScript e Next.js, usando a paginação como referência para migrar outras telas ao design system interno; também corrijo problemas de SSR e hidratação.',
        'Faço alterações em Python no processamento de regras de negócio e no mapeamento de campos JSON, investigo dados com MongoDB e PostgreSQL e uso Git para versionar alterações com a equipe.',
      ],
      stackLabel: 'Tecnologias utilizadas no trabalho',
      environmentLabel: 'Tecnologias presentes no ambiente do projeto',
      environmentNote: 'Tecnologias presentes na infraestrutura e no processamento de dados do projeto.',
    },
  },
} satisfies Record<Locale, ProfileCopy>;
