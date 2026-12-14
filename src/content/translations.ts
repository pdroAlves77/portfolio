import type { Locale } from '../lib/i18n';

export interface Messages {
  skip: string;
  homeLabel: string;
  mainNav: string;
  sectionNav: string;
  language: string;
  nav: readonly string[];
  contact: string;
  heroKicker: string;
  explore: string;
  interestsLabel: string;
  interests: readonly string[];
  workLabel: string;
  workTitle: string;
  index: string;
  source: string;
  projectStack: string;
  aboutLabel: string;
  aboutTitle: readonly [string, string];
  experienceLabel: string;
  experienceTitle: string;
  toolkitLabel: string;
  toolkitTitle: string;
  toolkitIntro: string;
  technologyCategories: string;
  groups: Readonly<Record<string, string>>;
  placeholderIcon: string;
  contactTitle: readonly [string, string];
  contactIntro: string;
  email: string;
  emailUnconfigured: string;
  backToTop: string;
}

export const messages = {
  en: {
    skip: 'Skip to content', homeLabel: 'Pedro Alves, home', mainNav: 'Main navigation', sectionNav: 'Section navigation', language: 'Language',
    nav: ['Work', 'About', 'Experience', 'Stack'], contact: 'Contact',
    heroKicker: 'Software Engineer / Brazil', explore: 'Explore my work', interestsLabel: 'Areas of interest',
    interests: ['Software engineering', 'Backend & architecture', 'Applied AI'],
    workLabel: 'Personal projects', workTitle: 'Selected work.', index: 'Index', source: 'Source code', projectStack: 'Project stack',
    aboutLabel: 'About me', aboutTitle: ['From the form', 'to the API'], experienceLabel: 'Professional background', experienceTitle: 'Experience.',
    toolkitLabel: 'Stack & technologies', toolkitTitle: 'Technical toolkit.', toolkitIntro: 'Includes tools I’m learning.', technologyCategories: 'Technology categories',
    groups: { frontend: 'Frontend', backend: 'Backend', databases: 'Databases', cloud: 'Cloud & DevOps', ai: 'AI & Automation' },
    placeholderIcon: 'Generic agent icon; official artwork not yet imported',
    contactTitle: ['Get in', 'touch.'], contactIntro: 'Have a question about my work? You can reach me using the links below.',
    email: 'Email', emailUnconfigured: 'Address to be configured', backToTop: 'Back to top',
  },
  'pt-BR': {
    skip: 'Ir para o conteúdo', homeLabel: 'Pedro Alves, início', mainNav: 'Navegação principal', sectionNav: 'Navegação por seções', language: 'Idioma',
    nav: ['Projetos', 'Sobre', 'Experiência', 'Stack'], contact: 'Contato',
    heroKicker: 'Engenheiro de Software / Brasil', explore: 'Conheça meus projetos', interestsLabel: 'Áreas de interesse',
    interests: ['Engenharia de software', 'Backend e arquitetura', 'IA aplicada'],
    workLabel: 'Projetos pessoais', workTitle: 'Projetos em destaque.', index: 'Índice', source: 'Código-fonte', projectStack: 'Stack do projeto',
    aboutLabel: 'Sobre mim', aboutTitle: ['Do formulário', 'à API'], experienceLabel: 'Trajetória profissional', experienceTitle: 'Experiência.',
    toolkitLabel: 'Stack e tecnologias', toolkitTitle: 'Stack tecnológica.', toolkitIntro: 'Inclui ferramentas que estou estudando.', technologyCategories: 'Categorias de tecnologias',
    groups: { frontend: 'Frontend', backend: 'Backend', databases: 'Bancos de dados', cloud: 'Cloud & DevOps', ai: 'IA e automação' },
    placeholderIcon: 'Ícone genérico de agente; marca oficial ainda não importada',
    contactTitle: ['Vamos', 'conversar.'], contactIntro: 'Tem alguma pergunta sobre meu trabalho? Você pode falar comigo pelos links abaixo.',
    email: 'E-mail', emailUnconfigured: 'Endereço a configurar', backToTop: 'Voltar ao topo',
  },
} satisfies Record<Locale, Messages>;

export const sectionIds = ['work', 'about', 'experience', 'stack'] as const;
