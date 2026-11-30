import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  lang: 'es-ES',
  title: 'Telefonía IP Corporativa',
  description: 'Guía de configuración de centralitas PBX con Asterisk / Issabel y teléfonos SIP',
  base: '/jorge-telefonia-ip/',
  lastUpdated: true,
  head: [['link', { rel: 'icon', href: '/jorge-telefonia-ip/capturas/logo.svg' }]],

  themeConfig: {
    logo: '/capturas/logo.svg',

    nav: [
      { text: 'Inicio', link: '/' },
      { text: 'Centralita PBX', link: '/guia/introduccion' },
      { text: 'Teléfonos SIP', link: '/telefonos/extensiones-sip' }
    ],

    sidebar: [
      {
        text: '1. Centralita PBX',
        items: [
          { text: 'Introducción a la VoIP', link: '/guia/introduccion' },
          { text: 'Instalación de Asterisk', link: '/guia/instalacion-asterisk' },
          { text: 'Issabel PBX (interfaz web)', link: '/guia/issabel' }
        ]
      },
      {
        text: '2. Extensiones y teléfonos',
        items: [
          { text: 'Extensiones SIP (PJSIP)', link: '/telefonos/extensiones-sip' },
          { text: 'Plan de marcado', link: '/telefonos/plan-de-marcado' },
          { text: 'Teléfonos y softphones', link: '/telefonos/softphones' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/jorgepaniagua1/jorge-telefonia-ip' }
    ],

    outline: { level: [2, 3], label: 'En esta página' },
    docFooter: { prev: 'Anterior', next: 'Siguiente' },
    lastUpdated: { text: 'Última actualización' },
    returnToTopLabel: 'Volver arriba',
    sidebarMenuLabel: 'Menú',
    darkModeSwitchLabel: 'Tema',
    search: { provider: 'local' },

    footer: {
      message: 'Trabajo de VitePress · Jorge Paniagua Asbun',
      copyright: 'Guía de Telefonía IP Corporativa · 2026'
    }
  }
})
