import { useEffect, useState } from 'react';
import { useForm, ValidationError } from '@formspree/react';
import { FiActivity, FiArrowRight, FiArrowUpRight, FiBarChart2, FiBox, FiCheckCircle, FiCode, FiCpu, FiDatabase, FiDownload, FiGithub, FiGlobe, FiLayers, FiLinkedin, FiMenu, FiMessageSquare, FiMoon, FiServer, FiSettings, FiSun, FiUsers, FiX, FiZap } from 'react-icons/fi';
import portrait from '../images/PortafolioProfile1.webp';
import cv from '../images/CV - Alvaro Soria.pdf';

const linkedin = 'https://www.linkedin.com/in/alvaro-rodrigo-soria-casali-60422a135/';
const github = 'https://github.com/Alvarosc90';
const valkiria = 'https://valkiria.tech/';
const capemi = 'https://capemi.ar/';

const navigation = [
  ['experience', 'Experiencia'],
  ['products', 'ValkirIA'],
  ['stack', 'Tecnologías'],
  ['education', 'Formación'],
  ['contact', 'Contacto'],
];

const products = [
  {
    id: 'valky', index: '00', eyebrow: 'AI INFRASTRUCTURE', title: 'Valky Core',
    headline: 'Orquestación de agentes y herramientas.',
    description: 'Arquitectura de agentes especializados, contexto persistente, MCP, validación de operaciones y trazabilidad de ejecuciones.',
    proof: ['MCP', 'Agentes', 'Contexto', 'QA', 'Observabilidad'], accent: 'cyan', icon: FiCpu,
  },
  {
    id: 'erp',
    index: '01',
    eyebrow: 'INDUSTRIA',
    title: 'Valkiria ERP',
    headline: 'ERP industrial modular en desarrollo.',
    description:
      'Producción, mantenimiento, inventario, compras, calidad, finanzas, logística, RRHH, accesos e integraciones en una misma plataforma.',
    proof: ['Producción', 'Mantenimiento', 'WMS', 'Compras', 'Calidad', 'RRHH'],
    accent: 'cyan',
    icon: FiSettings,
  },
  {
    id: 'trainia',
    index: '02',
    eyebrow: 'SPORT · FITNESS',
    title: 'TrainIA',
    headline: 'SaaS para gestión y entrenamiento.',
    description:
      'Multi-sede, membresías, pagos, asistencia, clases, caja, kiosco, comunidad, autogestión y herramientas para entrenadores y alumnos.',
    proof: ['Multi-sede', 'Pagos', 'QR', 'Caja', 'Coach IA', 'Autogestión'],
    accent: 'orange',
    icon: FiActivity,
  },
  {
    id: 'one',
    index: '03',
    eyebrow: 'AI BUSINESS OS',
    title: 'ValkirIA One',
    headline: 'IA y automatización para negocios.',
    description:
      'Agentes, CRM, WhatsApp, agenda, automatizaciones, marketing, reporting e integraciones dentro de un workspace por empresa.',
    proof: ['Agentes IA', 'CRM', 'WhatsApp', 'Agenda', 'Automatizaciones', 'Reporting'],
    accent: 'violet',
    icon: FiCpu,
  },
];

const experience = [
  {
    index: '13',
    visual: 'agents',
    type: 'CAPEMI · IA APLICADA',
    title: 'Búsqueda inteligente y conocimiento empresarial',
    description: 'Implementación de recuperación de información con modelos locales y bases vectoriales para el catálogo; diseño de una base de conocimiento independiente para agentes empresariales.',
    tags: ['RAG', 'Qdrant', 'Ollama', 'MCP'],
    icon: FiCpu,
  },
  {
    index: '14',
    visual: 'infra',
    type: 'CAPEMI · INFRAESTRUCTURA',
    title: 'Modernización de infraestructura y comunicaciones',
    description: 'Migración de servicios a VPS con entornos separados, respaldos y contenedores; integración de correo con Microsoft 365 y gestión de continuidad operativa.',
    tags: ['Docker', 'VPS', 'Microsoft 365', 'Caddy'],
    icon: FiServer,
  },
  {
    index: '01',
    visual: 'process',
    type: 'CAPEMI · INNOVACIÓN Y CALIDAD',
    title: 'Responsable de IT · Innovación y Calidad',
    description:
      'Desarrollo soluciones tecnológicas para áreas operativas y administrativas. Automatización de procesos, soporte a decisiones, infraestructura, proveedores e integración entre necesidades de negocio y tecnología.',
    tags: ['Procesos', 'IT', 'Automatización', 'Infraestructura', 'Proveedores'],
    icon: FiLayers,
    link: capemi,
    linkLabel: 'capemi.ar',
  },
  {
    index: '02',
    visual: 'central',
    type: 'CAPEMI · DESARROLLO FULL STACK',
    title: 'Sistema Central CAPEMI',
    description:
      'Plataforma interna para centralizar producción, mantenimiento, inventario, reclamos, accesos y circuitos por sector, con roles, trazabilidad y datos compartidos.',
    tags: ['React', 'Node.js', 'SQL', 'Roles', 'Trazabilidad'],
    icon: FiBox,
  },
  {
    index: '03',
    visual: 'web',
    type: 'CAPEMI · WEB Y COMUNICACIÓN',
    title: 'capemi.ar, rebranding y presencia digital',
    description:
      'Trabajo sobre el sitio institucional, actualización de presencia digital, contenidos y piezas vinculadas a comunicación, marketing y posicionamiento de la empresa.',
    tags: ['Web', 'Contenido', 'Rebranding', 'Marketing digital'],
    icon: FiGlobe,
    link: capemi,
    linkLabel: 'Visitar capemi.ar',
  },
  {
    index: '04',
    visual: 'bi',
    type: 'CAPEMI · BUSINESS INTELLIGENCE',
    title: 'Dashboards e indicadores en Power BI',
    description:
      'Tableros para producción, mantenimiento y seguimiento operativo: disponibilidad, MTBF, MTTR, fallas, piezas procesadas, actividades y otros indicadores de gestión.',
    tags: ['Power BI', 'DAX', 'Power Query', 'SQL', 'KPIs'],
    icon: FiBarChart2,
  },
  {
    index: '05',
    visual: 'odoo',
    type: 'CAPEMI · ODOO E INTEGRACIONES',
    title: 'Conector Odoo y reporting',
    description:
      'Consultas y cruces sobre ventas, compras, inventario, MRP, facturación y productos. Exportación de registros, reporting y conexión con procesos de planta.',
    tags: ['Odoo', 'Node.js', 'Express', 'APIs', 'Excel'],
    icon: FiDatabase,
  },
  {
    index: '06',
    visual: 'food',
    type: 'CAPEMI · AUTOMATIZACIÓN OPERATIVA',
    title: 'Gestión de comedor interno',
    description:
      'Sistema para menús, pedidos por empleado, demanda diaria y control de entrega mediante lectura de código de barras.',
    tags: ['React', 'Node.js', 'SQL', 'Código de barras'],
    icon: FiCheckCircle,
  },
  {
    index: '07',
    visual: 'people',
    type: 'CAPEMI · RRHH',
    title: 'Sistema de clima laboral',
    description:
      'Encuestas internas con autenticación, carga de respuestas, visualización estadística y seguimiento de resultados.',
    tags: ['React', 'Encuestas', 'Autenticación', 'Reportes'],
    icon: FiUsers,
  },
  {
    index: '08',
    visual: 'analytics',
    type: 'DATOS · ANÁLISIS',
    title: 'Análisis de producción, mantenimiento y datos',
    description:
      'Trabajos de análisis sobre ventas, rendimiento productivo, fallas de máquinas, piezas granalladas, actividades y datasets con Python, Excel y BI.',
    tags: ['Python', 'Excel', 'Power BI', 'SQL', 'Análisis de datos'],
    icon: FiBarChart2,
  },
  {
    index: '09',
    visual: 'agents',
    type: 'IA · DESARROLLO',
    title: 'Orquestación de agentes',
    description:
      'Flujo de agentes especializados para revisar frontend, backend, QA, consistencia visual, documentación y contexto de distintos proyectos en paralelo.',
    tags: ['Agentes IA', 'Frontend', 'Backend', 'QA', 'GitHub'],
    icon: FiCpu,
  },
  {
    index: '10',
    visual: 'automation',
    type: 'AUTOMATIZACIÓN · INTEGRACIONES',
    title: 'WhatsApp, n8n, Odoo e IA local',
    description:
      'Flujos conversacionales para consultar sistemas, interpretar pedidos y ejecutar acciones mediante webhooks, APIs y modelos locales.',
    tags: ['n8n', 'WhatsApp', 'Odoo', 'Ollama', 'Qwen', 'Webhooks'],
    icon: FiMessageSquare,
  },
  {
    index: '11',
    visual: 'infra',
    type: 'INFRAESTRUCTURA · DEPLOY',
    title: 'VPS, Docker, Cloudflare y entornos',
    description:
      'Configuración de entornos de desarrollo, staging y producción, despliegues, Docker, Linux, túneles Cloudflare, dominios, SSL y servicios auxiliares.',
    tags: ['Docker', 'Compose', 'Linux', 'VPS', 'Cloudflare', 'GitHub Actions', 'Caddy', 'Nginx'],
    icon: FiServer,
  },
  {
    index: '12',
    visual: 'vision',
    type: 'IA · COMPUTER VISION',
    title: 'Visión artificial con cámaras IP',
    description:
      'Detección y conteo de personas y vehículos utilizando streams RTSP, zonas de interés y modelos YOLO.',
    tags: ['Python', 'YOLO', 'RTSP', 'Computer Vision'],
    icon: FiZap,
  },
];

const capabilities = [
  { icon: FiCheckCircle, title: 'Seguridad y calidad', text: 'Control de acceso, aislamiento multiempresa, pruebas y recuperación.', tools: ['OAuth', 'JWT', 'RBAC', 'Multi-tenant', 'QA', 'Rollback'] },
  {
    icon: FiLayers,
    title: 'Procesos y producto',
    text: 'Relevamiento, diseño funcional, priorización y mejora continua.',
    tools: ['Discovery', 'UX operativo', 'Roadmap', 'Roles'],
  },
  {
    icon: FiCode,
    title: 'Desarrollo full stack',
    text: 'Aplicaciones web, SaaS, APIs y lógica de negocio.',
    tools: ['React', 'TypeScript', 'Node.js', 'Express', 'Sequelize', 'Python', 'React Native', 'Expo', 'Capacitor'],
  },
  {
    icon: FiCpu,
    title: 'IA y agentes',
    text: 'Agentes especializados, modelos locales y automatización asistida.',
    tools: ['MCP', 'RAG', 'Qdrant', 'Embeddings', 'LLM', 'Ollama', 'OpenAI', 'YOLO'],
  },
  {
    icon: FiDatabase,
    title: 'Datos y BI',
    text: 'Modelado, consultas, indicadores y visualización.',
    tools: ['Power BI', 'DAX', 'Power Query', 'SQL Server', 'MariaDB', 'PostgreSQL', 'Redis', 'pandas'],
  },
  {
    icon: FiMessageSquare,
    title: 'Integraciones',
    text: 'Conexión entre ERP, mensajería, pagos y servicios.',
    tools: ['Odoo 18', 'n8n', 'WhatsApp', 'Mercado Pago', 'REST APIs', 'JSON-RPC', 'Webhooks'],
  },
  {
    icon: FiServer,
    title: 'Infraestructura',
    text: 'Deploy, entornos, servidores y operación técnica.',
    tools: ['Docker', 'Compose', 'Linux', 'VPS', 'Cloudflare', 'GitHub Actions', 'Caddy', 'Nginx'],
  },
];

function Contact() {
  const [state, handleSubmit] = useForm('xyzgyvpp');

  return (
    <section id="contact" className="section contact-section">
      <div className="contact-copy">
        <span className="eyebrow">06 / CONTACTO</span>
        <h2>¿Trabajamos juntos?</h2>
        <p>Desarrollo, automatización, integraciones, datos, IA o producto.</p>
        <div className="contact-links">
          <a href={linkedin} target="_blank" rel="noopener noreferrer"><FiLinkedin /> LinkedIn <FiArrowUpRight /></a>
          <a href={github} target="_blank" rel="noopener noreferrer"><FiGithub /> GitHub <FiArrowUpRight /></a>
          <a href={valkiria} target="_blank" rel="noopener noreferrer"><FiGlobe /> Valkiria Project <FiArrowUpRight /></a>
        </div>
      </div>

      {state.succeeded ? (
        <div className="success-message" role="status">
          <FiCheckCircle />
          <h3>Mensaje recibido.</h3>
          <p>Gracias. Te respondo por email.</p>
        </div>
      ) : (
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-heading"><span>INICIAR CONVERSACIÓN</span><small>Respuesta por email</small></div>
          <label htmlFor="name">Nombre</label>
          <input id="name" name="name" autoComplete="name" placeholder="Tu nombre" required />
          <ValidationError prefix="Nombre" field="name" errors={state.errors} />
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" placeholder="nombre@empresa.com" required />
          <ValidationError prefix="Email" field="email" errors={state.errors} />
          <label htmlFor="message">Proyecto o necesidad</label>
          <textarea id="message" name="message" rows={5} placeholder="Contame brevemente qué necesitás." required />
          <ValidationError prefix="Mensaje" field="message" errors={state.errors} />
          <ValidationError errors={state.errors} />
          <button className="button primary" disabled={state.submitting} type="submit">
            {state.submitting ? 'Enviando…' : 'Enviar mensaje'} <FiArrowUpRight />
          </button>
        </form>
      )}
    </section>
  );
}

const filters = [
  { id: 'all', label: 'Todos', kinds: [] },
  { id: 'industry', label: 'Industria y procesos', kinds: ['process', 'central', 'food', 'people', 'odoo'] },
  { id: 'ai', label: 'IA y automatización', kinds: ['agents', 'automation', 'vision'] },
  { id: 'data', label: 'Datos y BI', kinds: ['bi', 'analytics'] },
  { id: 'infra', label: 'Cloud y web', kinds: ['infra', 'web'] },
];


const productLabels: Record<string, string> = {
  valky: 'AGENTS / CONTEXT / TOOLS',
  erp: 'OPERATIONS / DATA / WORKFLOWS',
  trainia: 'FITNESS / MANAGEMENT / MOBILE',
  one: 'CONVERSATIONS / CRM / AUTOMATION',
};

function ProductDiagram({ id }: { id: string }) {
  const variant = id === 'valky' ? 0 : id === 'erp' ? 1 : id === 'trainia' ? 2 : 3;
  return (
    <div className={'product-art art-' + id} aria-hidden="true">
      <svg viewBox="0 0 480 280" fill="none" focusable="false">
        <defs>
          <linearGradient id="orbit-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="currentColor" stopOpacity=".12" /><stop offset=".5" stopColor="currentColor" stopOpacity=".9" /><stop offset="1" stopColor="currentColor" stopOpacity=".1" />
          </linearGradient>
        </defs>
        <g stroke="currentColor" opacity=".16" strokeWidth="1">
          {[40,80,120,160,200,240].map(y => <path key={y} d={'M0 '+y+'H480'} />)}
          {[40,80,120,160,200,240,280,320,360,400,440].map(x => <path key={x} d={'M'+x+' 0V280'} />)}
        </g>
        {variant === 0 && <g stroke="url(#orbit-gradient)" strokeWidth="1.5">
          {[35,60,87,112].map(r => <circle key={r} cx="240" cy="140" r={r} />)}
          <ellipse cx="240" cy="140" rx="205" ry="66" transform="rotate(-24 240 140)" />
          <ellipse cx="240" cy="140" rx="205" ry="66" transform="rotate(24 240 140)" />
          <path d="M80 140H400M240 15V265" strokeDasharray="4 8" />
        </g>}
        {variant === 1 && <g stroke="url(#orbit-gradient)" strokeWidth="1.5">
          {[0,1,2,3].map(i => <path key={i} d={'M240 '+(20+i*42)+'L405 '+(87+i*42)+'L240 '+(154+i*42)+'L75 '+(87+i*42)+'Z'} />)}
          <path d="M75 87V213M405 87V213M240 154V280" strokeDasharray="4 6" />
        </g>}
        {variant === 2 && <g stroke="url(#orbit-gradient)" strokeWidth="1.5">
          {[0,1,2,3,4,5].map(i => <ellipse key={i} cx={124+i*46} cy="140" rx="51" ry={36+i*10} transform={'rotate(-32 '+(124+i*46)+' 140)'} />)}
          <path d="M35 217L445 63" strokeDasharray="4 6" />
        </g>}
        {variant === 3 && <g stroke="url(#orbit-gradient)" strokeWidth="1.5">
          {[0,1,2,3].map(i => <g key={i}><rect x={70+i*38} y={48+i*20} width={226-i*12} height={126-i*10} rx="22" /><path d={'M'+(296+i*26)+' '+(110+i*15)+'H'+(410-i*9)+'V'+(202+i*8)} /></g>)}
          <circle cx="410" cy="202" r="5" fill="currentColor"/>
        </g>}
        <g fill="currentColor"><circle cx="240" cy="140" r="4" /><circle cx="80" cy="140" r="2" /><circle cx="400" cy="140" r="2" /></g>
      </svg>
      <span>{productLabels[id]}</span>
    </div>
  );
}

function CaseList({ items }: { items: typeof experience }) {
  return <div className="case-list">{items.map(item => {
    const Icon = item.icon;
    return <details className="case-row" key={item.index}>
      <summary><Icon aria-hidden="true" /><span className="case-title"><small>{item.type.replace('CAPEMI · ', '')}</small><strong>{item.title}</strong></span><span className="case-expand" aria-hidden="true">+</span></summary>
      <div className="case-body"><p>{item.description}</p><div className="tag-row">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div>{item.link && <a className="inline-link" href={item.link} target="_blank" rel="noopener noreferrer">{item.linkLabel} <FiArrowUpRight /></a>}</div>
    </details>;
  })}</div>;
}

export default function Home() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState('all');
  const [expanded, setExpanded] = useState(false);
  const [productId, setProductId] = useState('valky');
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('portfolio-theme', theme); } catch { /* storage optional */ }
  }, [theme]);
  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenu(false); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);
  const corporateCases = experience.filter(item => item.type.startsWith('CAPEMI ·'));
  const otherCases = experience.filter(item => !item.type.startsWith('CAPEMI ·'));
  const selected = filters.find(item => item.id === filter);
  const matches = filter === 'all' ? corporateCases : corporateCases.filter(item => selected?.kinds.includes(item.visual));
  const visible = expanded ? matches : matches.slice(0, 6);
  const product = products.find(item => item.id === productId) ?? products[0];
  return (
    <div className="editorial-portfolio">
      <a className="skip-link" href="#main">Saltar al contenido</a>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#inicio" aria-label="Álvaro Soria, inicio"><span className="brand-mark">as<span>.</span></span><span className="brand-name">Álvaro Soria</span></a>
          <nav id="main-nav" className={menu ? 'navigation open' : 'navigation'} aria-label="Navegación principal">
            {navigation.map(([id, label]) => <a key={id} href={'#' + id} onClick={() => setMenu(false)}>{label}</a>)}
          </nav>
          <div className="header-actions">
            <button type="button" className="icon-button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={theme === 'dark' ? 'Activar modo claro' : 'Activar modo oscuro'}>{theme === 'dark' ? <FiSun /> : <FiMoon />}</button>
            <a className="header-cv" href={cv} download="CV-Alvaro-Soria.pdf"><FiDownload aria-hidden="true" /> CV</a>
            <button type="button" className="icon-button menu-toggle" aria-controls="main-nav" aria-expanded={menu} aria-label={menu ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setMenu(!menu)}>{menu ? <FiX /> : <FiMenu />}</button>
          </div>
        </div>
      </header>
      <main id="main">
        <section id="inicio" className="hero">
          <div className="hero-atmosphere" aria-hidden="true"><div className="halo halo-a" /><div className="halo halo-b" /><div className="halo halo-c" /><div className="hero-grid" /></div>
          <div className="hero-inner section">
            <div className="hero-copy">
              <div className="hero-kicker"><span className="kicker-dot" /> PORTFOLIO / ARGENTINA / 2026</div>
              <h1>Álvaro<br />Soria<span>.</span></h1>
              <p className="hero-lead">Ingeniería de software.<br /><em>Inteligencia artificial aplicada.</em></p>
              <p className="hero-description">Construyo sistemas, agentes e integraciones que transforman procesos reales en soluciones digitales.</p>
              <div className="hero-actions"><a className="button primary" href="#experience">Explorar mi trabajo <FiArrowRight aria-hidden="true" /></a><a className="button ghost" href={cv} download="CV-Alvaro-Soria.pdf"><FiDownload aria-hidden="true" /> Descargar CV</a><a className="inline-link" href={cv} target="_blank" rel="noopener noreferrer">Ver PDF <FiArrowUpRight aria-hidden="true" /></a></div>
              <div className="hero-social"><a href={linkedin} target="_blank" rel="noopener noreferrer"><FiLinkedin aria-hidden="true" /> LinkedIn</a><a href={github} target="_blank" rel="noopener noreferrer"><FiGithub aria-hidden="true" /> GitHub</a></div>
            </div>
            <div className="portrait-stage"><div className="portrait-orbit" aria-hidden="true" /><div className="portrait-frame"><img src={portrait} alt="Álvaro Soria" fetchPriority="high" /></div><span className="portrait-caption"><span>FIG. 01</span> / SOFTWARE &amp; AI</span></div>
            <div className="hero-index"><span>01 / PROFESIONAL &amp; EMPRENDEDOR</span><a href="#about">Descubrir mi perfil <FiArrowRight aria-hidden="true" /></a></div>
          </div>
        </section>
        <section id="about" className="section dual-section">
          <div className="section-intro"><span className="eyebrow">01 / PERFIL</span><h2>Dos caminos.<br />Una visión tecnológica.</h2></div>
          <div className="dual-paths">
            <article className="path corporate-path"><span className="path-type"><FiLayers aria-hidden="true" /> CARRERA PROFESIONAL</span><h3>CAPEMI</h3><strong>Responsable de IT · Innovación y Calidad</strong><p>Digitalización industrial, integración ERP, datos, infraestructura y mejora continua.</p><a className="inline-link" href="#experience">Experiencia profesional <FiArrowUpRight aria-hidden="true" /></a></article>
            <article className="path owner-path"><span className="path-type"><FiCpu aria-hidden="true" /> EMPRENDIMIENTO PROPIO</span><h3>ValkirIA Project</h3><strong>Founder &amp; Owner</strong><p>Dirección, arquitectura y desarrollo de productos SaaS e inteligencia artificial.</p><a className="inline-link" href="#products">Explorar productos <FiArrowUpRight aria-hidden="true" /></a></article>
          </div>
        </section>
        <section id="experience" className="section chapter corporate-chapter">
          <div className="chapter-heading"><div><span className="eyebrow">02 / CAPEMI · EXPERIENCIA PROFESIONAL</span><h2>Tecnología para<br />la industria.</h2></div><div className="chapter-note"><p>Responsable de IT · Innovación y Calidad. Proyectos de digitalización, automatización y datos aplicados a procesos empresariales.</p><a className="inline-link" href={capemi} target="_blank" rel="noopener noreferrer">CAPEMI <FiArrowUpRight aria-hidden="true" /></a></div></div>
          <div className="filter-bar" role="group" aria-label="Filtrar proyectos de CAPEMI">{filters.map(item => <button type="button" key={item.id} aria-pressed={filter === item.id} onClick={() => { setFilter(item.id); setExpanded(false); }}>{item.label}</button>)}</div>
          <p className="result-count" aria-live="polite">{visible.length} de {matches.length} proyectos · Seleccioná un caso para conocerlo</p>
          <CaseList items={visible} />
          {matches.length > 6 && <button type="button" className="button ghost more-cases" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? 'Ver menos' : 'Ver todos los proyectos'} <FiArrowRight aria-hidden="true" /></button>}
        </section>
        <section id="products" className="venture-section">
          <div className="section venture-inner">
            <div className="chapter-heading"><div><span className="eyebrow">03 / VALKIRIA PROJECT · FOUNDER &amp; OWNER</span><h2>Un ecosistema<br />de productos propios.</h2></div><div className="chapter-note"><p>Mi emprendimiento independiente. Software, SaaS e IA desde la arquitectura hasta la experiencia de usuario. Productos en desarrollo y evolución.</p><a className="inline-link" href={valkiria} target="_blank" rel="noopener noreferrer">valkiria.tech <FiArrowUpRight aria-hidden="true" /></a></div></div>
            <div className="product-explorer">
              <div className="product-selector" role="group" aria-label="Elegir producto de ValkirIA">{products.map(item => { const Icon = item.icon; return <button type="button" key={item.id} aria-pressed={product.id === item.id} aria-controls="selected-product" onClick={() => setProductId(item.id)}><Icon aria-hidden="true" /><span><small>{item.eyebrow}</small><strong>{item.title}</strong></span><FiArrowRight aria-hidden="true" /></button>; })}</div>
              <div id="selected-product" className="selected-product" aria-live="polite" key={product.id}>
                <ProductDiagram id={product.id} />
                <div className="product-content"><span className="eyebrow">PRODUCTO / {product.index}</span><h3>{product.title}</h3><strong>{product.headline}</strong><p>{product.description}</p><div className="tag-row">{product.proof.map(tag => <span key={tag}>{tag}</span>)}</div></div>
              </div>
            </div>
          </div>
        </section>
        <section id="stack" className="section chapter stack-section">
          <div className="chapter-heading"><div><span className="eyebrow">04 / TECNOLOGÍAS</span><h2>Mi stack técnico.</h2></div><div className="chapter-note"><p>Herramientas organizadas por las capacidades que permiten construir, integrar y operar software.</p></div></div>
          <div className="stack-table">{capabilities.map(item => { const Icon = item.icon; return <article className="stack-row" key={item.title}><div className="stack-heading"><Icon aria-hidden="true" /><div><h3>{item.title}</h3><p>{item.text}</p></div></div><div className="tag-row">{item.tools.map(tool => <span key={tool}>{tool}</span>)}</div></article>; })}</div>
          <details className="technical-details"><summary>Otros proyectos técnicos y exploraciones <span aria-hidden="true">+</span></summary><CaseList items={otherCases} /><a className="inline-link" href={github} target="_blank" rel="noopener noreferrer"><FiGithub aria-hidden="true" /> Más proyectos en GitHub <FiArrowUpRight aria-hidden="true" /></a></details>
        </section>
        <section id="education" className="section chapter education-section">
          <div className="section-intro"><span className="eyebrow">05 / FORMACIÓN</span><h2>Aprendizaje continuo.</h2></div>
          <div className="education-list"><article><span className="eyebrow">2026 · UTN</span><h3>Diplomatura en Python</h3><p>Aprobada · 225 horas.</p></article><article><span className="eyebrow">UNIVERSIDAD NACIONAL DE SANTIAGO DEL ESTERO</span><h3>Analista en Sistemas de Información</h3><p>Formación en sistemas, complementada con desarrollo Full Stack, datos y Business Intelligence.</p></article></div>
        </section>
        <Contact />
      </main>
      <footer className="site-footer"><div className="footer-inner"><div><a className="brand" href="#inicio"><span className="brand-mark">as<span>.</span></span><span>Álvaro Soria</span></a><p>Software · IA · Automatización</p></div><div className="footer-nav"><a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <FiArrowUpRight /></a><a href={github} target="_blank" rel="noopener noreferrer">GitHub <FiArrowUpRight /></a><a href={cv} download="CV-Alvaro-Soria.pdf">CV <FiDownload /></a></div><span className="footer-copy">© {new Date().getFullYear()} Álvaro Soria</span></div></footer>
    </div>
  );
}
