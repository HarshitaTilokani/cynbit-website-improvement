// Single source of truth for the choices shown in the form.
// The frontend loads these from GET /api/options, and the server validates against them.

const SERVICES = [
  {
    id: 'ai-automation',
    label: 'AI agents & automation',
    description: 'Agents, LLM workflows and voice assistants for day-to-day operations.',
    baseWeeks: 2,
    features: [
      { id: 'lead-agent', label: 'Lead and coordination agent', weeks: 2 },
      { id: 'doc-automation', label: 'Document and data-entry automation', weeks: 2 },
      { id: 'voice-agent', label: 'Voice agent', weeks: 3 },
      { id: 'stack-integration', label: 'Integration with my existing tools', weeks: 1 },
    ],
  },
  {
    id: 'software',
    label: 'Web or mobile software',
    description: 'Full-stack products, internal tools, dashboards and backend systems.',
    baseWeeks: 3,
    features: [
      { id: 'web-app', label: 'Web application', weeks: 3 },
      { id: 'mobile-app', label: 'Mobile application', weeks: 4 },
      { id: 'backend-api', label: 'Backend and APIs', weeks: 2 },
      { id: 'dashboard', label: 'Admin dashboard', weeks: 2 },
      { id: 'auth-roles', label: 'Logins and user roles', weeks: 1 },
      { id: 'payments', label: 'Online payments', weeks: 1 },
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud and migration',
    description: 'Hosting, deployment pipelines and moving legacy systems.',
    baseWeeks: 2,
    features: [
      { id: 'cloud-setup', label: 'AWS or Azure setup', weeks: 2 },
      { id: 'legacy-migration', label: 'Legacy system migration', weeks: 4 },
      { id: 'ci-cd', label: 'CI/CD pipeline', weeks: 1 },
      { id: 'security-review', label: 'Security review', weeks: 1 },
    ],
  },
  {
    id: 'marketing',
    label: 'Marketing and technical SEO',
    description: 'Search fixes, ad campaigns, CRM automation and landing pages.',
    baseWeeks: 1,
    features: [
      { id: 'technical-seo', label: 'Technical SEO', weeks: 2 },
      { id: 'performance-ads', label: 'Google or Meta ads', weeks: 1 },
      { id: 'crm-automation', label: 'CRM automation', weeks: 2 },
      { id: 'landing-pages', label: 'Landing pages and funnels', weeks: 1 },
    ],
  },
];

const TIMELINES = [
  { id: 'asap', label: 'As soon as possible', weeks: 4 },
  { id: '1-2-months', label: '1 to 2 months', weeks: 8 },
  { id: '3-plus-months', label: '3 months or more', weeks: 16 },
  { id: 'flexible', label: 'Flexible', weeks: null },
];

const BUDGETS = [
  { id: 'under-1l', label: 'Under ₹1 lakh' },
  { id: '1l-5l', label: '₹1 to 5 lakh' },
  { id: '5l-15l', label: '₹5 to 15 lakh' },
  { id: '15l-plus', label: 'Above ₹15 lakh' },
  { id: 'not-sure', label: 'Not sure yet' },
];

module.exports = { SERVICES, TIMELINES, BUDGETS };
