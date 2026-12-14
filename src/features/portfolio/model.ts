export type TechnologyStatus = 'practiced' | 'roadmap';
export type Technology = Readonly<{
  id: string;
  name: string;
  icon: string;
  status: TechnologyStatus;
  fallback?: string;
  isPlaceholder?: boolean;
}>;
export type TechnologyGroup = Readonly<{
  id: string;
  title: string;
  technologies: readonly Technology[];
}>;
