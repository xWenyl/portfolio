export type SiteLink = {
  label: string;
  href: string;
  icon: 'github' | 'linkedin' | 'download' | 'mail';
  external?: boolean;
  footer?: boolean;
};

export const links = [
  { label: 'github.com/xwenyl', href: 'https://github.com/xwenyl', icon: 'github', external: true, footer: true },
  { label: 'linkedin.com/in/o-brzakala', href: 'https://www.linkedin.com/in/o-brzakala', icon: 'linkedin', external: true, footer: true },
  { label: 'CV — PDF', href: '/cv.pdf', icon: 'download', footer: true  },
  { label: 'oskar@wenyl.dev', href: 'mailto:oskar@wenyl.dev', icon: 'mail'},
] satisfies SiteLink[];
