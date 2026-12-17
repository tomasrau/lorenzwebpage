/**
 * Textos de interfaz en inglés de EE. UU. (ROADMAP E5, tarea 3 · decisión D3).
 *
 * Mismas claves que es.ts (lo garantiza el tipo). Todo lo que no está en `translated` se muestra
 * como "[EN] " + el texto en español: así se ve lo que falta. Las listas se traducen completas.
 * Traducción y adaptación de E5, pendiente de tu validación texto por texto (D3).
 */
import es, { type Dictionary } from './es';
import { withFallback, type DeepPartial } from './untranslated';

const translated: DeepPartial<Dictionary> = {
  meta: {
    home: {
      title: 'Lorenz | Business Intelligence and data for financial decisions',
      description:
        'Business Intelligence, quantitative and economic research, and technology transformation for companies that need to make better decisions from their financial data.'
    },
    services: {
      title: 'Services | Lorenz',
      description:
        'Business Intelligence, financial intelligence, data architecture, Quant Research and economic research. Five service lines held to the same quantitative standard.'
    },
    about: {
      title: 'About | Lorenz',
      description: 'A Business Intelligence and quant analytics consultancy for informed decisions in economics, finance and capital markets.'
    },
    contact: {
      title: 'Contact | Lorenz',
      description: 'Fill out the form or message us on WhatsApp. We will get back to you to set up an initial meeting.'
    },
    privacy: {
      title: 'Privacy policy | Lorenz',
      description: 'Privacy policy and personal data processing for the Lorenz website.'
    },
    notFound: {
      title: 'Page not found | Lorenz',
      description: 'The page you are looking for does not exist or has moved.'
    }
  },

  // El selector de idioma no es una traducción: en la versión inglesa ofrece volver al español.
  languageSwitch: {
    ariaLabel: 'Leer esta página en español'
  },

  nav: {
    home: 'Home',
    services: 'Services',
    method: 'Method',
    about: 'About',
    contact: 'Contact',
    cta: 'Book a meeting'
  },

  hero: {
    eyebrow: 'Data-driven financial management',
    title: 'Clarity to steer the future.',
    lead: 'We bring finance, data and quantitative research together to turn information into management decisions.',
    primaryCta: 'Book a meeting',
    secondaryCta: 'See our approach'
  },

  dashboard: {
    label: 'Sample dashboard',
    nav: ['Overview', 'Revenue', 'Profitability', 'Cash flow', 'Budgets'],
    eyebrow: 'Finance management',
    title: 'Executive summary',
    period: 'Q2 2026',
    comparison: 'vs Q1 2026',
    kpis: [
      { label: 'Total revenue', value: 24.8, unit: 'M', delta: 12.5 },
      { label: 'EBITDA', value: 8.4, unit: 'M', delta: 8.2 },
      { label: 'EBITDA margin', value: 33.8, unit: '%', delta: 2.1 },
      { label: 'Free cash flow', value: 5.7, unit: 'M', delta: 15.3 }
    ],
    deltaSuffix: 'vs prior quarter',
    trendTitle: 'Revenue vs expenses',
    trendSeries: ['Revenue', 'Expenses'],
    cashTitle: 'Cash flow',
    mixTitle: 'Profitability by line',
    mix: [
      { label: 'Product A', value: 38.4 },
      { label: 'Product B', value: 29.7 },
      { label: 'Services', value: 21.5 }
    ]
  },

  problem: {
    eyebrow: 'The problem',
    title: 'Scattered information turns every decision into a bet.',
    lead: 'When banks, spreadsheets, accounting systems and teams don’t speak the same language, management spends its time rebuilding the past instead of planning what comes next.'
  },

  approach: {
    eyebrow: 'Our approach',
    title: 'We use technology so management can make better decisions.',
    lead: 'We handle the data, models and technology behind your financial information, so management can understand the business, anticipate deviations and act with judgment.',
    note: 'Each solution is designed around the company’s team, infrastructure and level of maturity, without tying it to a closed platform.',
    differentiators: [
      {
        title: 'Financial judgment',
        text: 'We work with the profitability, cash, costs and tax structure of each business. That is why every metric answers a specific management question.'
      },
      {
        title: 'Quantitative rigor',
        text: 'Every model is tested against historical data and delivered with its assumptions in writing, so your team can review and challenge it.'
      },
      {
        title: 'Infrastructure that fits',
        text: 'The solution can live in your company’s own cloud account or in an environment managed by Lorenz. Either way, access and documentation are clear from day one.'
      },
      {
        title: 'Ongoing support',
        text: 'We document the solution and train your team to run it. If you prefer to hand it off, Lorenz takes care of maintenance.'
      }
    ]
  },

  capabilities: {
    eyebrow: 'Integrated capabilities',
    title: 'Capabilities to understand the business and run it better.',
    lead: 'We design each solution around how your business actually works. We bring together information that is scattered today, add financial judgment and turn it into models and analysis for decision-making.',
    integration: {
      eyebrow: 'Data integration',
      title: 'One reliable source for the whole company.',
      text: 'We bring sales, banks, purchasing and market data together in a single, traceable model. It feeds the dashboards, budgets, scenarios and reports that management relies on.',
      diagram: {
        stages: ['Sources', 'Integration', 'Model', 'Deliverables', 'Decision'],
        sources: ['Sales and invoicing', 'Banks and collections', 'Purchasing and stock', 'Spreadsheets', 'Market data'],
        integration: { title: 'Integration', items: ['Automated loading', 'Validation'] },
        hub: { title: 'Data model', items: ['Metrics', 'Models'] },
        outputs: ['Management dashboards', 'Budget and control', 'Scenarios', 'Research reports'],
        decision: 'Management decisions'
      }
    },
    finance: {
      eyebrow: 'Financial judgment',
      title: 'Metrics that explain the business.',
      text: 'Profitability, cash, costs and forecasts designed for decision-making.',
      tags: ['Profitability', 'Cash', 'Costs', 'Forecasts']
    },
    research: {
      eyebrow: 'Quantitative research',
      title: 'Models to read the economy and the markets.',
      text: 'Models, scenarios and reports that put every financial decision in context.',
      steps: ['Models', 'Scenarios', 'Reports']
    }
  },

  services: {
    eyebrow: 'Services',
    title: 'Five practices, one quantitative standard.',
    lead: 'We design each solution from the data model to the analysis management relies on, and leave it running in your infrastructure or ours.',
    cardLink: 'View service',
    allLink: 'View all services',
    featuresTitle: 'What’s included',
    backLink: 'All services',
    othersTitle: 'Other services'
  },

  scenarios: {
    eyebrow: 'Where we apply it',
    title: 'Each service, applied to a concrete problem.',
    lead: 'Five situations from different industries and how each service line would solve them. These are illustrative scenarios, not client cases.',
    illustrativeLabel: 'Illustrative scenario',
    solutionLabel: 'Approach',
    serviceLabel: 'Service'
  },

  method: {
    eyebrow: 'How we work',
    title: 'Five stages, from assessment to implementation.',
    lead: 'Each stage ends with a concrete deliverable. You know what was done, what comes next and what information you will decide with.',
    deliverableLabel: 'Deliverable:'
  },

  about: {
    eyebrow: 'About',
    title: 'From chaos, order.',
    lead: 'A Business Intelligence, quantitative and economic research, and technology transformation consultancy for companies that need to make better financial decisions from their data.',
    focusTitle: 'Focus',
    focus: 'Business Intelligence and quant analytics for informed decisions in economics, finance and capital markets.',
    conceptTitle: 'The name',
    concept: [
      'No company makes decisions in a predictable world.',
      'The economy and markets behave like chaotic systems, where a small change in a result or a regulation ends up moving an entire interdependent system. Edward Lorenz, the scientist behind chaos theory and the famous "butterfly effect", showed that in these systems the exact future cannot be anticipated or predicted. He also showed that chaos has a shape. Trajectories never repeat, yet they move within a pattern that can be studied, and that is how the attractor that bears his name was born.',
      'This reflects the challenge management faces in organizations. Pricing decisions are made, demand is estimated and the call to invest or wait is taken with incomplete information, in a context that changes faster than the ability to predict it.',
      'This is where our work begins. We organize the data of organizations and their context, and build intelligent models that show which variables can move results. On that basis we build possible scenarios with realistic assumptions, so management knows what may happen and what to do in each case, and can adjust strategy and direction in time when reality shifts.',
      'Hence the name Lorenz, in recognition of his contribution. Our logo represents an orbit of the Lorenz system that closes on itself in the middle of chaos. The value we bring to every client is an order that makes better decisions possible.'
    ],
    teamTitle: 'Founder',
    photoAlt: 'Tomás Rau, founder of Lorenz, in an office.',
    person: {
      name: 'Tomás Rau',
      role: 'Founder of Lorenz'
    },
    profileTitle: 'Who is behind it',
    experience: {
      value: '10+',
      label: 'years of experience in strategy, data and technology transformation'
    },
    languagesTitle: 'Languages',
    languages: 'Spanish · English',
    bio: [
      'Tomás Rau is a strategy and Data & Analytics consultant with more than eight years of experience helping organizations make better decisions from their data. He founded Lorenz to bring that approach to companies that need to put their information in order and turn it into strategic direction.',
      'His work starts with the business. He first identifies the decisions management needs to make and agrees with its owners on the objectives, metrics and targets that will measure impact; he then designs a proposed solution. Next, he turns those needs into engineered data products, dashboards and analytics models, and guides the implementation, coordinating technical teams and flagging deviations early so management can decide on priorities and timelines while there is still time.',
      'He has worked on projects in banking and financial services, real estate, energy, consumer goods and digital platforms, for finance, risk, operations and HR. His experience spans quantitative research, valuations and investment project analysis, leading data teams across several countries and technology transformation in large organizations.',
      'Lorenz brings that combination together, the strategic view of a management consultancy and the technical capability to build analytics solutions, and puts it to work for small and midsize businesses, from the initial assessment through implementation and adoption.'
    ],
    skillsTitle: 'Skills',
    skills: [
      'Strategic management',
      'Data-driven decision making',
      'KPIs, targets and baselines',
      'Roadmaps and prioritization',
      'Project and data governance',
      'Stakeholder management',
      'Team leadership',
      'Investment project appraisal',
      'Digital and technology transformation'
    ],
    educationTitle: 'Education',
    thesisLabel: 'Thesis',
    education: [
      {
        title: 'Master’s in Strategic and Technology Management',
        place: 'Instituto Tecnológico de Buenos Aires (ITBA)',
        thesis: 'Research and business plan for algorithmic trading'
      },
      {
        title: 'Bachelor’s in Industrial Economics',
        place: 'Universidad Nacional de General Sarmiento (UNGS)',
        thesis: 'Research and development of an investment plan'
      }
    ],
    certificationsTitle: 'Certifications',
    certifications: [
      { title: 'Capital Markets Expert', place: 'Bolsas y Mercados Argentinos (BYMA)' },
      { title: 'Postgraduate Diploma in Business Intelligence', place: 'Universidad Tecnológica Nacional (UTN)' },
      { title: 'Data Science: Machine Learning', place: 'HarvardX' }
    ]
  },

  contact: {
    eyebrow: 'Contact',
    title: 'Tell us what you need to solve.',
    lead: 'Fill out the form or message us on WhatsApp. We will get back to you to set up an initial meeting.',
    details: {
      email: { title: 'Email' },
      whatsapp: { title: 'WhatsApp', text: 'Message us' },
      meeting: { title: 'Meeting', text: 'By video call' }
    },
    social: {
      title: 'Follow us',
      text: 'News and content from Lorenz on data, the economy and markets.',
      instagram: 'Follow us on Instagram',
      linkedin: 'Follow us on LinkedIn'
    },
    form: {
      title: 'Contact form',
      emailSubject: 'New inquiry from lorenz.ar',
      name: { label: 'Full name *', placeholder: 'e.g., John Smith' },
      email: { label: 'Work email *', placeholder: 'e.g., john@company.com' },
      company: { label: 'Company *', placeholder: 'e.g., Acme Inc.' },
      role: { label: 'Job title', placeholder: 'e.g., Finance manager' },
      service: {
        label: 'Service of interest',
        otherOption: { value: 'otro', label: 'Something else' }
      },
      message: {
        label: 'What do you need to solve? *',
        placeholder: 'Briefly tell us how you manage your data or finances today and what you would like to improve.'
      },
      consent: {
        before: 'I agree that Lorenz may process my data to respond to this inquiry, as described in the ',
        link: 'Privacy policy',
        after: '.'
      },
      submit: 'Send inquiry',
      sending: 'Sending...',
      success: {
        title: 'We received your inquiry',
        text: 'We will email you to set up an initial meeting. Thank you.'
      },
      error: {
        before: 'We couldn’t send your inquiry. Please try again or email us at ',
        after: '.'
      }
    }
  },

  footer: {
    tagline: 'Business Intelligence, quantitative and economic research, and technology transformation for better decisions from financial data.',
    navTitle: 'Navigation',
    servicesTitle: 'Services',
    copyright: '© {year} Lorenz. All rights reserved.',
    privacy: 'Privacy policy'
  },

  notFound: {
    eyebrow: 'Error 404',
    title: 'Page not found',
    text: 'The page you are looking for does not exist or has moved.',
    homeLink: 'Back to home'
  },

  ui: {
    skipLink: 'Skip to content',
    menu: {
      open: 'Open menu',
      close: 'Close menu',
      navLabel: 'Main navigation'
    },
    languageSwitch: {
      groupLabel: 'Language'
    },
    whatsappFab: 'Message us on WhatsApp',
    footer: {
      contactTitle: 'Contact'
    },
    form: {
      requiredHint: 'Fields marked with * are required.',
      errors: {
        required: 'Please fill out this field.',
        email: 'Enter a valid email, for example name@company.com.',
        consent: 'We need your consent to respond.'
      }
    }
  },

  privacy: {
    logoAlt: 'Lorenz, back to home',
    eyebrow: 'Legal information',
    title: 'Privacy policy',
    updated: 'Updated December 17, 2026',
    sections: [
      {
        title: 'Controller and scope',
        text: 'Lorenz uses the data submitted through this website solely to respond to inquiries and to schedule meetings related to its professional services.'
      },
      {
        title: 'Data we collect',
        text: 'The contact form may ask for your name, work email, company, job title, service of interest and a description of your inquiry. If you write to us on WhatsApp or by email, we receive the data you include in your message.'
      },
      {
        title: 'Purpose and legal basis',
        text: 'Data is processed with the consent you give when you submit the form. It is not sold or used for third-party campaigns. It is used only to handle your inquiry and for related communications.'
      },
      {
        title: 'Providers and retention',
        text: 'Form submissions are processed by Formspree, a third-party form provider for static websites that keeps a copy of each submission on its platform. The information may also be kept in Lorenz’s company inbox for as long as needed to handle the inquiry and to meet applicable obligations.'
      },
      {
        title: 'Your rights and contact',
        text: 'You can request access to, correction of or deletion of your data by writing to ',
        afterEmail: '.'
      },
      {
        title: 'Changes to this policy',
        text: 'This policy may be updated when services, providers or applicable requirements change. The date of the latest update is shown at the top of this page.'
      }
    ]
  }
};

const en: Dictionary = withFallback(es, translated);
export default en;
