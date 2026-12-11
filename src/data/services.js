import { SERVICE_ICONS } from '../config/icons'

/**
 * The five Creatif products. `cardDescription` is the homepage card copy as
 * supplied in the brief. `previewNote` is the status line in the Services
 * dropdown preview (descriptive, not a statistic).
 */
export const services = [
  {
    slug: 'crm',
    path: '/services/crm',
    name: 'CUSTOMIZED CRM SOFTWARE',
    cardTitle: 'CUSTOMIZED CRM SOFTWARE',
    navLabel: 'CUSTOMIZED CRM SOFTWARE',
    navHint: 'Leads, customers & follow-ups',
    icon: SERVICE_ICONS['crm'],
    previewNote: 'Lead pipeline in view',
    visual: 'crm',
    cardDescription:
      'Build stronger relationships, track leads and manage customers with CUSTOMIZED CRM SOFTWARE tailored to your business.',
  },
  {
    slug: 'erp',
    path: '/services/erp',
    name: 'CUSTOMIZED ERP SOFTWARE',
    cardTitle: 'CUSTOMIZED ERP SOFTWARE',
    navLabel: 'CUSTOMIZED ERP SOFTWARE',
    navHint: 'Sales, billing, inventory & staff',
    icon: SERVICE_ICONS['erp'],
    previewNote: 'Every module connected',
    visual: 'erp',
    cardDescription:
      'Connect and automate your core business operations with CUSTOMIZED ERP SOFTWARE tailored to your workflows.',
  },
  {
    slug: 'flexflow-ai',
    path: '/services/flexflow-ai',
    name: 'CUSTOMIZED SOFTWARE',
    cardTitle: 'CUSTOMIZED SOFTWARE',
    navLabel: 'CUSTOMIZED SOFTWARE',
    navHint: 'Software tailored to your workflows',
    icon: SERVICE_ICONS['flexflow-ai'],
    previewNote: 'Built around your business',
    visual: 'flexflow',
    cardDescription:
      'Streamline your operations with software tailored to your business workflows, goals and existing systems.',
  },
  {
    slug: 'kinetix-payroll',
    path: '/services/kinetix-payroll',
    name: 'PAYROLL SYSTEM',
    cardTitle: 'PAYROLL SYSTEM',
    navLabel: 'PAYROLL SYSTEM',
    navHint: 'Salaries, attendance & HR',
    icon: SERVICE_ICONS['kinetix-payroll'],
    previewNote: 'Payslips generated automatically',
    visual: 'payroll',
    cardDescription:
      'Manage employees, attendance and payroll efficiently with streamlined HR software.',
  },
  {
    slug: 'ai-chatbot',
    path: '/services/ai-chatbot',
    name: 'AI CHATBOT',
    cardTitle: 'AI CHATBOT',
    navLabel: 'AI CHATBOT',
    navHint: 'Automated customer conversations',
    icon: SERVICE_ICONS['ai-chatbot'],
    previewNote: 'Answering customers 24/7',
    visual: 'chatbot',
    // NOTE: supplied card copy describes a point-of-sale system, while the
    // AI CHATBOT page describes conversational AI. Review before launch.
    cardDescription:
      'Power your sales with a reliable point-of-sale system built for modern businesses.',
  },
]

export const getService = (slug) => services.find((s) => s.slug === slug)
