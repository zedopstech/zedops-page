/**
 * Mega-menu definitions for the main nav: Products, Solutions, Resources, Company.
 *
 * Rendering is data-driven (src/components/MegaMenu.tsx): each section declares its layout, so
 * adding an item or a section is a data change, not a component change.
 *
 * Rules
 * - No dead links. A resource with no content yet (walkthroughs, videos, case studies) is
 *   declared with `hidden: true` and is not rendered until the content exists.
 * - No pricing links (HIDE_PRICING in src/config/siteFocus.ts stays the switch for those).
 * - Product entries come from src/data/productSuites.ts so names and focus lines match the pages.
 */
import { BookOpen, Briefcase, Building2, CalendarClock, Clapperboard, Compass, FileText, GraduationCap, HardHat, Info, LifeBuoy, Mail, Map, PlayCircle, Rocket, Shield, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { platformFoundation, productHref, productSuites, SUITE_ORDER } from "@/data/productSuites";

export interface NavItem {
  icon: LucideIcon;
  label: string;
  desc: string;
  href: string;
  /** Suite code shown before the label ("Zed-SC"). */
  code?: string;
  external?: boolean;
  /** Persona photo, for `cards` sections. */
  image?: string;
  /** Declared but not shown until the content exists. */
  hidden?: boolean;
}

export interface NavSection {
  heading: string;
  /** list: icon rows · cards: image cards. `cols` applies to lists. */
  layout?: "list" | "cards";
  cols?: 1 | 2;
  items: readonly NavItem[];
}

export interface NavMenu {
  intro: { title: string; body: string };
  sections: readonly NavSection[];
  cta?: { label: string; href: string };
  /** Grid template for the sections on desktop (Tailwind classes). */
  grid: string;
  /** Optional dark band under the sections. */
  band?: { icon: LucideIcon; label: string; desc: string; href: string; action: string };
}

const suiteItems: NavItem[] = SUITE_ORDER.map((id) => ({
  icon: productSuites[id].icon,
  code: productSuites[id].code,
  label: productSuites[id].name,
  desc: productSuites[id].focus,
  href: productHref(id),
}));

const ai = platformFoundation.find((f) => f.id === "ai")!;
const core = platformFoundation.find((f) => f.id === "core")!;

const products: NavMenu = {
  intro: { title: "Products", body: "Four connected suites for the construction lifecycle: estimate, procure, execute, control." },
  grid: "grid-cols-[2fr_1fr]",
  sections: [
    { heading: "Product suites", cols: 2, items: suiteItems },
    {
      heading: "Platform",
      items: [
        { icon: productSuites.enterprise.icon, label: "ZedOps Enterprise", desc: "All four suites, one record", href: productHref("enterprise") },
        { icon: core.icon, label: "Zed Core", desc: "Directory, projects, settings", href: core.href },
        { icon: Compass, label: "All modules", desc: "Every capability in detail", href: "/solutions" },
      ],
    },
  ],
  cta: { label: "Explore products", href: "/products" },
  band: { icon: ai.icon, label: "Zed AI", desc: "Intelligence on your own project data", href: ai.href, action: "Explore Zed AI" },
};

const solutions: NavMenu = {
  intro: { title: "Solutions", body: "ZedOps by the way your organisation works." },
  grid: "grid-cols-[1fr_2fr]",
  sections: [
    {
      heading: "Find your fit",
      items: [
        { icon: HardHat, label: "By industry", desc: "MEP, EPC and specialist contractors", href: "/#industries" },
        { icon: Building2, label: "By company", desc: "Contractors, owners, consultants", href: "/how-we-help/company" },
        { icon: Briefcase, label: "By department", desc: "Field, office, commercial, quality", href: "/how-we-help/team" },
        { icon: Users, label: "By role", desc: "What each role sees and does", href: "/how-we-help/role" },
        { icon: CalendarClock, label: "By project stage", desc: "Preconstruction to closeout", href: "/how-we-help/project-stage" },
      ],
    },
    {
      heading: "Built for you",
      layout: "cards",
      items: [
        { icon: HardHat, label: "General contractors", desc: "Trades, logs and closeout", href: "/who-we-serve/general-contractors", image: "/personas/site-supervisor.jpg" },
        { icon: Users, label: "Project managers", desc: "Schedule to punch", href: "/who-we-serve/project-managers", image: "/personas/project-managers.jpg" },
        { icon: Briefcase, label: "Consultants & CM firms", desc: "Many clients, one view", href: "/who-we-serve/consultants", image: "/contractors/subco.webp" },
        { icon: Building2, label: "Owners & developers", desc: "Portfolio visibility", href: "/who-we-serve/owners", image: "/personas/company-owner.jpg" },
      ],
    },
  ],
  cta: { label: "How we help", href: "/how-we-help" },
};

const resources: NavMenu = {
  intro: { title: "Resources", body: "Guides, product help and notes from the field." },
  grid: "grid-cols-1",
  sections: [
    {
      heading: "Learn",
      cols: 2,
      items: [
        { icon: BookOpen, label: "Blog", desc: "Notes from the field", href: "/blog" },
        { icon: LifeBuoy, label: "Knowledge base & help center", desc: "Guides and how-tos", href: "https://docs.zedops.com/", external: true },
        { icon: Map, label: "Product roadmap", desc: "What's live and next", href: "/roadmap" },
        { icon: PlayCircle, label: "Product walkthroughs", desc: "Guided tours by suite", href: "/resources/walkthroughs", hidden: true },
        { icon: Clapperboard, label: "Product videos", desc: "See each suite in action", href: "/resources/videos", hidden: true },
        { icon: FileText, label: "Case studies", desc: "Customer stories", href: "/resources/case-studies", hidden: true },
        { icon: GraduationCap, label: "Early access programme", desc: "Pilot ZedOps with our team", href: "/early-access" },
      ],
    },
  ],
  cta: { label: "Browse the blog", href: "/blog" },
};

const company: NavMenu = {
  intro: { title: "Company", body: "Who we are and how to reach us." },
  grid: "max-w-[640px] grid-cols-2",
  sections: [
    {
      heading: "About ZedOps",
      items: [
        { icon: Info, label: "About us", desc: "Our story and team", href: "/about" },
        { icon: Shield, label: "Security & compliance", desc: "How we protect your data", href: "/security" },
      ],
    },
    {
      heading: "Get in touch",
      items: [
        { icon: Mail, label: "Contact us", desc: "Talk to our team", href: "/contact" },
        { icon: Rocket, label: "Contact sales", desc: "Plan a roll-out", href: "/contact?topic=sales" },
      ],
    },
  ],
  cta: { label: "Book a demo", href: "/demo" },
};

export const dropdownMenus = {
  Products: products,
  Solutions: solutions,
  Resources: resources,
  Company: company,
} as const satisfies Record<string, NavMenu>;

export type DropdownKey = keyof typeof dropdownMenus;

/** Items that are ready to show. */
export const visibleItems = (section: NavSection): readonly NavItem[] => section.items.filter((item) => !item.hidden);
