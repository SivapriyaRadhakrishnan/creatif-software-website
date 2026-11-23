/**
 * Central icon map. Every icon on the site comes from lucide-react, imported
 * by name so only the icons actually used end up in the bundle.
 *
 * Shared concepts (products, navigation, contact details, core features) are
 * mapped here once so the same idea always gets the same icon everywhere.
 * Size and stroke are set globally in global.css (--icon-* tokens, .lucide).
 */
import {
  House,
  BuildingComplex,
  Grid2x2,
  Mail,
  Phone,
  MapPin,
  Clock3,
  UsersRound,
  Boxes,
  Dumbbell,
  WalletCards,
  Bot,
  Workflow,
  Sparkles,
  ChartNoAxesCombined,
  Zap,
  GitBranch,
  BrainCircuit,
  ListChecks,
  Lightbulb,
  TrendingUp,
  Gauge,
  ChartPie,
  ShieldCheck,
  Headset,
  Plug,
  Users,
  CircleQuestionMark,
  CircleCheck,
} from 'lucide-react'

/** Product icons, keyed by service slug. */
export const SERVICE_ICONS = {
  crm: UsersRound,
  erp: Boxes,
  'flexflow-ai': Dumbbell,
  'kinetix-payroll': WalletCards,
  'ai-chatbot': Bot,
}

/** Main navigation. */
export const NAV_ICONS = {
  home: House,
  about: BuildingComplex,
  services: Grid2x2,
  contact: Mail,
}

/** Contact details (footer, contact page). */
export const CONTACT_ICONS = {
  email: Mail,
  phone: Phone,
  location: MapPin,
  hours: Clock3,
}

/** Recurring business features and advantages. */
export const FEATURE_ICONS = {
  automation: Workflow,
  aiAssistant: Sparkles,
  insights: ChartNoAxesCombined,
  speed: Zap,
  workflow: GitBranch,
  analytics: BrainCircuit,
  tasks: ListChecks,
  simple: Lightbulb,
  growth: TrendingUp,
  efficiency: Gauge,
  businessInsights: ChartPie,
  security: ShieldCheck,
  support: Headset,
  integration: Plug,
  team: Users,
  faq: CircleQuestionMark,
  success: CircleCheck,
}
