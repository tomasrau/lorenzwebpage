/**
 * Textos de interfaz en español (ROADMAP E2 · R-04, A-51; arquitectura en E4; redacción E5).
 *
 * E5 (REDESIGN §3.4, manual §5.6): voseo en todo el sitio (P4); posicionamiento del manual (D1);
 * sin oferta explícita de duración ni gratuidad, con formulario y WhatsApp como canales (P5);
 * sin superlativos ni afirmaciones absolutas. Los textos de "Nosotros" salen del manual de marca.
 * Los textos que se repiten por ítem (servicios, pasos, problemas, escenarios) están en
 * src/content/. Las claves `href`, `icon` y `value` no son texto y no se traducen.
 */

const es = {
  meta: {
    home: {
      title: 'Lorenz | Business Intelligence y datos para decisiones financieras',
      description:
        'Business Intelligence, research cuantitativo y transformación tecnológica para empresas que necesitan decidir mejor a partir de sus datos financieros.'
    },
    services: {
      title: 'Servicios | Lorenz',
      description:
        'Business Intelligence, inteligencia financiera, arquitectura de datos, automatización y research cuantitativo. Cinco líneas de servicio con un mismo criterio financiero.'
    },
    about: {
      title: 'Nosotros | Lorenz',
      description:
        'Consultora de Business Intelligence, research cuantitativo y transformación tecnológica y digital, con foco en la industria financiera y el mercado de capitales.'
    },
    contact: {
      title: 'Contacto | Lorenz',
      description:
        'Completá el formulario o escribinos por WhatsApp. Te respondemos para coordinar una reunión inicial.'
    },
    privacy: {
      title: 'Política de privacidad | Lorenz',
      description: 'Política de privacidad y tratamiento de datos personales del sitio web de Lorenz.'
    },
    notFound: {
      title: 'Página no encontrada | Lorenz',
      description: 'La página que buscás no existe o cambió de dirección.'
    }
  },

  languageSwitch: {
    ariaLabel: 'Read this page in English'
  },

  /** Navegación (REDESIGN §3.2). Las URL salen del mapa de rutas; acá solo van los nombres. */
  nav: {
    home: 'Inicio',
    services: 'Servicios',
    method: 'Método',
    about: 'Nosotros',
    contact: 'Contacto',
    cta: 'Coordinar una reunión'
  },

  hero: {
    eyebrow: 'Gestión financiera basada en datos',
    title: 'Claridad para dirigir el futuro.',
    lead: 'Integramos finanzas, datos y tecnología para transformar información en dirección estratégica.',
    primaryCta: 'Coordinar una reunión',
    secondaryCta: 'Conocer el enfoque',
    toolsLabel: 'Tecnologías que integramos'
  },

  /**
   * Herramientas que se nombran en los servicios y en la antigua sección de confianza. Son prueba,
   * no titular (REDESIGN §3.4): van en la marquesina del hero.
   */
  tools: ['Google Cloud', 'BigQuery', 'Looker Studio', 'Power BI', 'Tableau', 'Make', 'Zapier', 'n8n', 'AppSheet', 'Python', 'SQL', 'Excel / Sheets'],

  /**
   * Tablero ilustrativo del hero (decisión D7): rótulos y cifras de la versión anterior. Es una
   * muestra de interfaz, no un resultado de clientes. Las cifras se formatean por idioma.
   */
  dashboard: {
    label: 'Tablero ilustrativo',
    nav: ['Resumen', 'Ingresos', 'Rentabilidad', 'Flujo de caja', 'Presupuestos'],
    eyebrow: 'Dirección financiera',
    title: 'Resumen ejecutivo',
    period: 'T2 2026',
    comparison: 'vs T1 2026',
    kpis: [
      { label: 'Ingresos totales', value: 24.8, unit: 'M', delta: 12.5 },
      { label: 'EBITDA', value: 8.4, unit: 'M', delta: 8.2 },
      { label: 'Margen EBITDA', value: 33.8, unit: '%', delta: 2.1 },
      { label: 'Flujo de caja libre', value: 5.7, unit: 'M', delta: 15.3 }
    ],
    deltaSuffix: 'vs trimestre anterior',
    trendTitle: 'Ingresos vs gastos',
    trendSeries: ['Ingresos', 'Gastos'],
    cashTitle: 'Flujo de caja',
    mixTitle: 'Rentabilidad por línea',
    mix: [
      { label: 'Producto A', value: 38.4 },
      { label: 'Producto B', value: 29.7 },
      { label: 'Servicios', value: 21.5 }
    ]
  },

  problem: {
    eyebrow: 'El problema de mercado',
    title: 'La información dispersa convierte cada decisión en una apuesta.',
    lead: 'Cuando bancos, planillas, sistemas contables y equipos no hablan el mismo idioma, la dirección dedica su tiempo a reconstruir el pasado en lugar de planificar lo que viene.'
  },

  /** Enfoque: tesis existente y cuatro diferenciales tomados de la sección de confianza (REDESIGN §3.3). */
  approach: {
    eyebrow: 'Nuestro enfoque',
    title: 'Usamos la tecnología para que la dirección decida mejor.',
    lead: 'Nos ocupamos de la tecnología y los datos detrás de la información financiera. Así la dirección puede entender el negocio, anticipar desvíos y actuar con criterio.',
    note: 'Cada solución se diseña según las herramientas, el equipo y el nivel de madurez de la empresa, sin atarla a una plataforma cerrada.',
    differentiators: [
      {
        title: 'Criterio financiero',
        text: 'Trabajamos con EBITDA, flujo de caja, estructura impositiva y rentabilidad por producto. Por eso cada indicador responde a una pregunta concreta del negocio.'
      },
      {
        title: 'Datos bajo tu control',
        text: 'La base de datos se arma en la cuenta de nube de tu empresa (Google Cloud). Los datos y los accesos quedan en tus manos.'
      },
      {
        title: 'Consistencia verificada',
        text: 'Controlamos de forma automática la consistencia entre datos contables y bancarios para detectar errores de reporte, desfasajes de caja y diferencias de stock.'
      },
      {
        title: 'Autonomía del equipo',
        text: 'Documentamos, capacitamos y entregamos el código. Tu equipo puede operar la solución sin depender de nosotros.'
      }
    ]
  },

  /** Capacidades integradas: textos de la versión anterior (sección "Soluciones"). */
  capabilities: {
    eyebrow: 'Capacidades integradas',
    title: 'Capacidades para entender el negocio y operarlo mejor.',
    lead: 'Diseñamos cada solución a partir de cómo funciona tu negocio. Reunimos la información que hoy está dispersa, le sumamos criterio financiero y automatizamos las tareas que se repiten.',
    integration: {
      eyebrow: 'Integración de datos',
      title: 'Una fuente confiable para toda la empresa.',
      text: 'Conectamos ERP, CRM, bancos y operaciones en una arquitectura centralizada, trazable y preparada para crecer.',
      nodes: { erp: 'ERP', banks: 'Bancos', crm: 'CRM', operations: 'Operaciones', hub: 'Gestión' }
    },
    finance: {
      eyebrow: 'Criterio financiero',
      title: 'Indicadores que explican el negocio.',
      text: 'Rentabilidad, caja, costos y proyecciones pensados para decidir.',
      tags: ['Rentabilidad', 'Caja', 'Costos', 'Proyecciones']
    },
    automation: {
      eyebrow: 'Automatización operativa',
      title: 'Procesos que no dependen de la carga manual.',
      text: 'Flujos automáticos, alertas y conciliaciones que liberan tiempo sin perder control.',
      steps: ['Flujos automáticos', 'Alertas', 'Conciliaciones']
    }
  },

  services: {
    eyebrow: 'Servicios',
    title: 'Cinco líneas de trabajo, un mismo criterio financiero.',
    lead: 'Diseñamos e implementamos cada solución, desde el modelo de datos hasta el tablero de dirección, y la dejamos funcionando en manos de tu equipo.',
    cardLink: 'Ver servicio',
    allLink: 'Ver todos los servicios',
    featuresTitle: 'Qué incluye',
    backLink: 'Todos los servicios',
    othersTitle: 'Otros servicios'
  },

  /** Escenarios ilustrativos (D2, S8): sin métricas y rotulados. */
  scenarios: {
    eyebrow: 'Dónde aplicamos',
    title: 'Cada servicio, frente a un problema concreto.',
    lead: 'Cinco situaciones de distintas industrias y cómo las resolvería cada línea de servicio. Son escenarios ilustrativos, no casos de clientes.',
    illustrativeLabel: 'Escenario ilustrativo',
    solutionLabel: 'Propuesta',
    serviceLabel: 'Servicio'
  },

  method: {
    eyebrow: 'Cómo trabajamos',
    title: 'Cinco etapas, del diagnóstico a la autonomía.',
    lead: 'Cada etapa cierra con un entregable concreto. Sabés qué se hizo, qué sigue y con qué información vas a decidir.',
    deliverableLabel: 'Entregable:'
  },

  /** Nosotros (REDESIGN §3.1): posicionamiento, foco y concepto del manual de marca, y perfil del fundador. */
  about: {
    eyebrow: 'Nosotros',
    title: 'Del caos, un orden.',
    lead: 'Consultora de Business Intelligence, research cuantitativo y transformación tecnológica y digital para empresas que necesitan tomar mejores decisiones financieras a partir de sus datos.',
    focusTitle: 'Foco',
    focus: 'Business Intelligence y quant analytics para la industria financiera y el mercado de capitales.',
    conceptTitle: 'El nombre',
    concept:
      'El nombre y el símbolo remiten a Edward Lorenz, uno de los padres de la teoría del caos, del efecto mariposa y del atractor que lleva su nombre. El isotipo es la órbita periódica LR del sistema de Lorenz, una trayectoria exacta que se cierra sobre sí misma dentro del caos. En eso consiste nuestro trabajo, en encontrar orden y certeza dentro de sistemas complejos.',
    /** Perfil del fundador: capacidades, forma de trabajo, trayectoria, formación y certificaciones. */
    teamTitle: 'Fundador',
    photoAlt: 'Tomás Rau, fundador de Lorenz, trabajando con una laptop.',
    person: {
      name: 'Tomás Rau',
      role: 'Fundador de Lorenz'
    },
    profileTitle: 'Quién está detrás',
    experience: {
      value: '8+',
      label: 'años de experiencia en estrategia, datos y transformación tecnológica'
    },
    languagesTitle: 'Idiomas',
    languages: 'Español · Inglés',
    bio: [
      'Tomás Rau es consultor en estrategia y Data & Analytics, con más de ocho años de experiencia ayudando a organizaciones a tomar mejores decisiones a partir de sus datos. Fundó Lorenz para llevar ese criterio a empresas que necesitan ordenar su información y convertirla en dirección estratégica.',
      'Su trabajo empieza por el negocio. Primero identifica qué decisiones necesita tomar la dirección y define con sus responsables los objetivos, los indicadores y las metas con que se va a medir el impacto; después, diseña una propuesta de solución. Luego, convierte esas necesidades en ingeniería de productos de datos, tableros y modelos de inteligencia analítica, y acompaña la implementación coordinando a los equipos técnicos y anticipando desvíos, de modo que la dirección pueda decidir a tiempo sobre prioridades y plazos.',
      'Trabajó en proyectos de banca y servicios financieros, real estate, energía, consumo y plataformas digitales, para áreas de finanzas, riesgos, operaciones y RRHH. Su experiencia abarca investigación cuantitativa, valuaciones y análisis de proyectos de inversión, dirección de equipos de datos en varios países y transformación tecnológica en grandes organizaciones.',
      'Lorenz reúne esa combinación, la mirada estratégica de una consultora de gestión y la capacidad técnica para construir soluciones analíticas, y la pone al servicio de PyMEs, desde el diagnóstico hasta la implementación y adopción.'
    ],
    skillsTitle: 'Competencias',
    skills: [
      'Dirección estratégica',
      'Decisiones basadas en datos',
      'KPIs, metas y líneas de base',
      'Hojas de ruta y priorización',
      'Gobierno de proyectos y de datos',
      'Gestión de stakeholders',
      'Liderazgo de equipos',
      'Evaluación de proyectos de inversión',
      'Transformación digital y tecnológica'
    ],
    educationTitle: 'Formación',
    thesisLabel: 'Tesis',
    education: [
      {
        title: 'Maestría en Dirección Estratégica y Tecnológica',
        place: 'Instituto Tecnológico de Buenos Aires (ITBA)',
        thesis: 'Investigación y plan de negocio en trading algorítmico'
      },
      {
        title: 'Licenciatura en Economía Industrial',
        place: 'Universidad Nacional de General Sarmiento (UNGS)',
        thesis: 'Investigación y desarrollo de un plan de inversión'
      }
    ],
    certificationsTitle: 'Certificaciones',
    certifications: [
      { title: 'Experto en Mercado de Capitales', place: 'Bolsas y Mercados Argentinos (BYMA)' },
      { title: 'Diplomatura en Business Intelligence', place: 'Universidad Tecnológica Nacional (UTN)' },
      { title: 'Data Science: Machine Learning', place: 'HarvardX' }
    ]
  },

  contact: {
    eyebrow: 'Contacto',
    title: 'Contanos qué necesitás resolver.',
    lead: 'Completá el formulario o escribinos por WhatsApp. Te respondemos para coordinar una reunión inicial.',
    details: {
      email: { title: 'Email' },
      whatsapp: { title: 'WhatsApp', text: 'Escribinos' },
      meeting: { title: 'Reunión', text: 'Por Google Meet o Zoom' }
    },
    form: {
      title: 'Formulario de contacto',
      emailSubject: 'Nueva consulta desde lorenz.ar',
      name: { label: 'Nombre y apellido *', placeholder: 'Por ejemplo, Juan Pérez' },
      email: { label: 'Email laboral *', placeholder: 'Por ejemplo, juan@empresa.com' },
      company: { label: 'Empresa *', placeholder: 'Por ejemplo, Servicorp S.A.' },
      role: { label: 'Cargo', placeholder: 'Por ejemplo, director de finanzas' },
      service: {
        label: 'Servicio de interés',
        otherOption: { value: 'otro', label: 'Otro tema' }
      },
      message: {
        label: '¿Qué necesitás resolver? *',
        placeholder: 'Contanos brevemente cómo gestionás hoy tus datos o tus finanzas y qué te gustaría mejorar.'
      },
      consent: {
        before: 'Acepto que Lorenz trate mis datos para responder esta consulta, según la ',
        link: 'Política de privacidad',
        after: '.'
      },
      submit: 'Enviar consulta',
      sending: 'Enviando...',
      success: {
        title: 'Recibimos tu consulta',
        text: 'Te vamos a escribir para coordinar una reunión inicial. Gracias.'
      },
      error: {
        before: 'No pudimos enviar la consulta. Probá de nuevo o escribinos a ',
        after: '.'
      }
    }
  },

  footer: {
    tagline: 'Business Intelligence, research cuantitativo y transformación tecnológica para decidir mejor a partir de los datos financieros.',
    navTitle: 'Navegación',
    servicesTitle: 'Servicios',
    copyright: '© {year} Lorenz. Todos los derechos reservados.',
    privacy: 'Política de privacidad'
  },

  notFound: {
    eyebrow: 'Error 404',
    title: 'Página no encontrada',
    text: 'La página que buscás no existe o cambió de dirección.',
    homeLink: 'Volver al inicio'
  },

  ui: {
    skipLink: 'Saltar al contenido',
    menu: {
      open: 'Abrir menú',
      close: 'Cerrar menú',
      navLabel: 'Navegación principal'
    },
    languageSwitch: {
      groupLabel: 'Idioma'
    },
    footer: {
      contactTitle: 'Contacto'
    },
    form: {
      requiredHint: 'Los campos marcados con * son obligatorios.',
      errors: {
        required: 'Completá este campo.',
        email: 'Ingresá un email válido, por ejemplo nombre@empresa.com.',
        consent: 'Para responderte necesitamos tu consentimiento.'
      }
    }
  },

  privacy: {
    logoAlt: 'Lorenz, volver al inicio',
    eyebrow: 'Información legal',
    title: 'Política de privacidad',
    updated: 'Actualizada el 16 de diciembre de 2026',
    sections: [
      {
        title: 'Responsable y alcance',
        text: 'Lorenz usa los datos enviados mediante este sitio únicamente para responder consultas y coordinar reuniones relacionadas con sus servicios profesionales.'
      },
      {
        title: 'Datos que recopilamos',
        text: 'El formulario de contacto puede solicitar nombre, email laboral, empresa, cargo, servicio de interés y una descripción de la consulta. Si escribís por WhatsApp o por email, recibimos los datos que incluyas en el mensaje.'
      },
      {
        title: 'Finalidad y base del tratamiento',
        text: 'Los datos se tratan con el consentimiento otorgado al enviar el formulario. No se venden ni se utilizan para campañas de terceros. Solo se emplean para gestionar la consulta y mantener comunicaciones vinculadas con ella.'
      },
      {
        title: 'Proveedores y conservación',
        text: 'El envío del formulario se procesa mediante FormSubmit, un proveedor externo de formularios para sitios estáticos. La información también puede conservarse en la casilla corporativa de Lorenz durante el tiempo necesario para atender la consulta y cumplir obligaciones aplicables.'
      },
      {
        title: 'Derechos y contacto',
        text: 'Podés solicitar acceso, corrección o eliminación de tus datos escribiendo a ',
        afterEmail: '.'
      },
      {
        title: 'Cambios en esta política',
        text: 'Esta política puede actualizarse cuando cambien los servicios, proveedores o requisitos aplicables. La fecha de actualización se indicará al inicio de esta página.'
      }
    ] as { title: string; text: string; afterEmail?: string }[]
  }
};

export type Dictionary = typeof es;
export default es;
