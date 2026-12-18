import type { IconName } from "@data/icons";

export type Tech = { label: string; href?: string };
export type TechGroup = { label: string; icon: IconName; items: Tech[] };

export const techGroups = [
    {
        label: "Frontend",
        icon: "code",
        items: [
            { label: "TypeScript", href: "https://www.typescriptlang.org" },
            {
                label: "JavaScript (ES6+)",
                href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
            },
            { label: "Svelte", href: "https://svelte.dev" },
            { label: "SvelteKit", href: "https://svelte.dev/docs/kit" },
            { label: "React", href: "https://react.dev" },
            { label: "Astro", href: "https://astro.build" },
            {
                label: "HTML5",
                href: "https://developer.mozilla.org/en-US/docs/Web/HTML",
            },
            {
                label: "CSS3",
                href: "https://developer.mozilla.org/en-US/docs/Web/CSS",
            },
            { label: "Tailwind CSS", href: "https://tailwindcss.com" },
            { label: "Responsywne UI" },
            { label: "Optymalizacja wydajności" },
            { label: "Dostępność (WCAG)" },
        ],
    },
    {
        label: "Dane i API",
        icon: "database",
        items: [
            { label: "REST API" },
            { label: "Zod", href: "https://zod.dev" },
            { label: "SQL" },
        ],
    },
    {
        label: "AI",
        icon: "robot",
        items: [
            { label: "AI-assisted development" },
            { label: "OpenCode", href: "https://opencode.ai" },
            { label: "Agenci AI" },
        ],
    },
    {
        label: "Backend i toolkit",
        icon: "terminal",
        items: [
            { label: "Node.js", href: "https://nodejs.org" },
            { label: "Docker", href: "https://www.docker.com" },
            { label: "Git", href: "https://git-scm.com" },
            { label: "Vite", href: "https://vite.dev" },
            { label: "pnpm", href: "https://pnpm.io" },
        ],
    },
    {
        label: "E-commerce i CMS",
        icon: "shopping-cart",
        items: [
            { label: "WordPress", href: "https://wordpress.org" },
            { label: "WooCommerce", href: "https://woocommerce.com" },
        ],
    },
] satisfies TechGroup[];

const techHrefs = new Map(
    techGroups.flatMap((group) =>
        group.items
            .filter((tech): tech is Tech & { href: string } => Boolean(tech.href))
            .map((tech) => [tech.label, tech.href] as const),
    ),
);

export function getTechHref(label: string) {
    return techHrefs.get(label);
}
