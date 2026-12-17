/** Datos de contacto y canales: no dependen del idioma. */
export const site = {
  name: 'Lorenz',
  email: 'info@lorenz.ar',
  whatsappUrl: 'https://wa.me/message/Q4LZOLT235M4D1',
  /** Redes de la empresa: se muestran en Contacto y en el pie, y van en los datos estructurados. */
  social: {
    instagram: { url: 'https://www.instagram.com/lorenz.qa/', handle: '@lorenz.qa' },
    linkedin: { url: 'https://www.linkedin.com/company/lorenz-ia/', handle: 'Lorenz' }
  },
  formEndpoint: 'https://formsubmit.co/ajax/info@lorenz.ar'
} as const;
