// ===== Configuración editable =====
export const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '5493764809286'
export const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT || ''

// Prefijo de rutas para archivos de /public ("/" en Vercel, "/portfolio/" en GitHub Pages)
const BASE = import.meta.env.BASE_URL

export const PROFILE = {
  name: 'Máximo Velázquez',
  email: 'maximovelazquezc@gmail.com',
  github: 'https://github.com/eemasii',
  linkedin: 'https://www.linkedin.com/in/maximovq/',
  cv: `${BASE}cv-maximo-velazquez.pdf`,
}

export const NAV_LINKS = [
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#habilidades', label: 'Habilidades' },
  { href: '#formacion', label: 'Formación' },
  { href: '#contacto', label: 'Contacto' },
]

// Para agregar capturas: colocá el archivo en /public/images/ y completá `image`.
export const PROJECTS = [
  {
    title: 'Pachamama Colorada — Ecosistema Web y Despliegue en VPS',
    role: 'Proyecto real en producción · Frontend, API, Admin y DevOps básico',
    featured: true,
    image: `${BASE}images/pachamama.jpg`,
    summary:
      'Ecosistema e-commerce con arquitectura desacoplada para un comercio real: tienda pública, API REST independiente y panel de administración en producción. Incluye catálogo dinámico, gestión de stock y pedidos, emisión de tickets imprimibles y escaneo de códigos de barras.',
    highlight:
      'Configuración completa de infraestructura y despliegue en VPS propio: CloudPanel, Nginx, DNS con subdominios api. y admin., certificados SSL con Let’s Encrypt, gestión de procesos con PM2, acceso por SSH y resolución de problemas de CORS y puertos en producción.',
    tech: ['TypeScript', 'Vue.js', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'VPS / Linux', 'CloudPanel', 'PM2'],
    links: [
      { label: 'Visitar sitio', href: 'https://pachamamacolorada.com.ar', type: 'site' },
      { label: 'Cliente web', href: 'https://github.com/eemasii/Pachamama-v1', type: 'github' },
      { label: 'API REST', href: 'https://github.com/eemasii/pachamama-api', type: 'github' },
      { label: 'Panel admin', href: 'https://github.com/eemasii/pachamama-admin', type: 'github' },
    ],
  },
  {
    title: 'MegaMoto — Sitio Web Comercial',
    role: 'Agencia de marketing · Colaboración freelance',
    image: `${BASE}images/megamoto.jpg`,
    summary:
      'Desarrollo y puesta a punto de sitio web comercial orientado a exhibición de catálogo y contacto con clientes.',
    tech: ['Wix', 'Diseño Web Responsive'],
    links: [{ label: 'Visitar sitio', href: 'https://www.megamoto.com.ar/', type: 'site' }],
  },
]

export const SKILLS = [
  { title: 'Frontend y UI', icon: 'code', items: ['TypeScript', 'JavaScript (ES6+)', 'Vue.js', 'React', 'Tailwind CSS', 'Vite', 'HTML5', 'CSS3', 'Diseño responsive'] },
  { title: 'Backend y bases de datos', icon: 'database', items: ['Node.js', 'Express', 'PHP', 'Laravel', 'MongoDB', 'MySQL', 'APIs REST', 'Autenticación y sesiones'] },
  { title: 'Despliegue e Infraestructura', icon: 'server', items: ['VPS / Linux', 'SSH', 'CloudPanel', 'DNS', 'SSL (Let’s Encrypt)', 'PM2', 'CORS', 'Vercel', 'Netlify', 'Render'] },
  { title: 'Herramientas y flujo de trabajo', icon: 'wrench', items: ['Git', 'GitHub', 'WordPress', 'Wix', 'Desarrollo asistido con IA', 'Inglés técnico'] },
]
