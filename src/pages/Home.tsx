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
  ['about', 'Perfil'],
  ['experience', 'CAPEMI · IT'],
  ['products', 'ValkirIA · Owner'],
  ['stack', 'Stack'],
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
    tools: ['Docker', 'Linux', 'VPS', 'Cloudflare', 'GitHub'],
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

export default function Home() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState('all');
  const [expanded, setExpanded] = useState(false);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('portfolio-theme', theme); } catch { /* storage optional */ }
  }, [theme]);
  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenu(false); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);
  const selected = filters.find(item => item.id === filter);
  const corporateCases = experience.filter(item => item.type.startsWith('CAPEMI ·'));
  const otherCases = experience.filter(item => !item.type.startsWith('CAPEMI ·'));
  const matches = filter === 'all' ? corporateCases : corporateCases.filter(item => selected?.kinds.includes(item.visual));
  const visible = expanded ? matches : matches.slice(0, 6);
  return (
    <div className="future-portfolio">
      <a className="skip-link" href="#main">Saltar al contenido</a>
      <header className="site-header">
        <a className="brand" href="#inicio"><span className="monogram">AS<span>.</span></span><span>ÁLVARO SORIA<small>SOFTWARE / AI / AUTOMATION</small></span></a>
        <nav id="main-nav" className={menu ? 'navigation open' : 'navigation'} aria-label="Navegación principal">
          {navigation.map(([id, label]) => <a key={id} href={'#' + id} onClick={() => setMenu(false)}>{label}</a>)}
        </nav>
        <div className="sidebar-note"><span>INDEPENDENT BUILDER</span><span>ARGENTINA / 2026</span></div>
        <div className="header-actions">
          <a className="header-cv" href={cv} download="CV-Alvaro-Soria.pdf" aria-label="Descargar CV"><FiDownload /><span> CV</span></a>
          <button type="button" className="icon-button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={theme === 'dark' ? 'Activar modo claro' : 'Activar modo oscuro'}>{theme === 'dark' ? <FiSun /> : <FiMoon />}</button>
          <button type="button" className="icon-button menu-toggle" aria-expanded={menu} aria-controls="main-nav" aria-label={menu ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setMenu(!menu)}>{menu ? <FiX /> : <FiMenu />}</button>
        </div>
      </header>
      <main id="main">
        <section id="inicio" className="section future-hero">
          <div className="future-intro">
            <div className="status-line"><i /> Córdoba, Argentina <span> / </span> Software & IA</div>
            <p className="eyebrow">ÁLVARO SORIA / PORTFOLIO 2026</p>
            <h1>Software.<br />Inteligencia<br /><em>artificial<span>.</span></em></h1>
            <p className="hero-description">Soy Álvaro Soria. Diseño software, agentes de IA y automatizaciones. Mi actividad profesional en CAPEMI y mi emprendimiento ValkirIA Project son dos ámbitos independientes.</p>
            <div className="hero-actions">
              <a className="button primary" href="#products">Explorar proyectos <FiArrowUpRight /></a>
              <a className="button ghost" href={cv} download="CV-Alvaro-Soria.pdf"><FiDownload /> Descargar CV</a>
              <a className="text-action" href={cv} target="_blank" rel="noopener noreferrer">Ver CV <FiArrowUpRight /></a>
            </div>
            <div className="future-social"><a href={linkedin} target="_blank" rel="noopener noreferrer"><FiLinkedin /> LinkedIn</a><a href={github} target="_blank" rel="noopener noreferrer"><FiGithub /> GitHub</a></div>
          </div>
          <aside className="future-identity">
            <div className="identity-top"><span>AS / IDENTITY</span><FiCpu /></div>
            <div className="identity-photo"><img src={portrait} alt="Álvaro Soria" fetchPriority="high" /></div>
            <div className="identity-info"><span className="identity-name">Álvaro Soria</span><p>Software · IA · Automatización</p></div>
            <div className="identity-roles"><a className="identity-role corporate" href="#experience"><span>CAPEMI / EMPLEO</span><strong>Responsable de IT</strong><small>Innovación y Calidad <FiArrowUpRight /></small></a><a className="identity-role owner" href="#products"><span>VALKIRIA / EMPRENDIMIENTO</span><strong>Founder &amp; Owner</strong><small>Productos propios <FiArrowUpRight /></small></a></div>
            <div className="identity-tags"><span>Full Stack</span><span>AI Agents</span><span>DevOps</span><span>Data</span></div>
          </aside>
          <div className="focus-strip">
            {[[FiCode,'Software','Web · SaaS · Mobile'],[FiCpu,'Inteligencia artificial','MCP · RAG · Agentes'],[FiDatabase,'Datos','SQL · BI · Qdrant'],[FiServer,'Infraestructura','Docker · Cloud · QA']].map(([Icon, title, desc]) => {
              const FeatureIcon = Icon as typeof FiCode;
              return <div key={String(title)}><FeatureIcon /><span><strong>{String(title)}</strong><small>{String(desc)}</small></span></div>;
            })}
          </div>
        </section>
        <section id="about" className="section future-section">
          <div className="section-heading split-heading"><div><span className="eyebrow">01 / PERFIL</span><h2>Dos ámbitos. Una especialidad.</h2></div><p>Ingeniería de software, innovación y desarrollo de productos, con responsabilidades diferenciadas.</p></div>
          <div className="profile-grid role-grid"><article className="future-panel corporate"><span className="role-label"><FiLayers /> EMPLEO PROFESIONAL</span><h3>CAPEMI</h3><strong>Responsable de IT · Innovación y Calidad</strong><p>Digitalización industrial, integración ERP, Business Intelligence, infraestructura y mejora continua.</p><a className="inline-link" href="#experience">Ver experiencia en CAPEMI <FiArrowUpRight /></a></article><article className="future-panel owner"><span className="role-label"><FiCode /> EMPRENDIMIENTO PROPIO</span><h3>ValkirIA Project</h3><strong>Founder &amp; Owner</strong><p>Dirección de producto, arquitectura y desarrollo de soluciones SaaS, software e inteligencia artificial.</p><a className="inline-link" href="#products">Ver productos propios <FiArrowUpRight /></a></article></div>
        </section>
        <section id="experience" className="section future-section">
          <div className="section-heading split-heading"><div><span className="eyebrow">02 / CAPEMI · EXPERIENCIA PROFESIONAL</span><h2>Innovación en la industria.</h2></div><p>Mi trabajo como Responsable de IT, con foco en innovación y calidad. Casos de CAPEMI sin información interna confidencial.</p></div>
          <div className="filter-bar" aria-label="Filtrar experiencia">{filters.map(item => <button type="button" key={item.id} aria-pressed={filter === item.id} onClick={() => { setFilter(item.id); setExpanded(false); }}>{item.label}</button>)}</div>
          <p className="result-count" aria-live="polite">{visible.length} de {matches.length} casos</p>
          <div className="future-cases">{visible.map(item => { const Icon = item.icon; return <article className="future-panel case-tile" key={item.index}><div className="tile-top"><Icon /><span>{item.type}</span></div><h3>{item.title}</h3><p>{item.description}</p><div className="tag-row">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div>{item.link && <a className="inline-link" href={item.link} target="_blank" rel="noopener noreferrer">{item.linkLabel} <FiArrowUpRight /></a>}</article>; })}</div>
          {matches.length > 6 && <button type="button" className="button ghost more-cases" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>{expanded ? 'Mostrar menos' : 'Ver todos los casos'} <FiArrowRight /></button>}
          
        </section>
        <section id="products" className="section future-section">
          <div className="section-heading split-heading"><div><span className="eyebrow">03 / VALKIRIA PROJECT · FOUNDER &amp; OWNER</span><h2>Mi emprendimiento tecnológico.</h2></div><p>Productos propios, separados de mi actividad profesional en CAPEMI. Soluciones en desarrollo y evolución. <a className="inline-link" href={valkiria} target="_blank" rel="noopener noreferrer">Conocer ValkirIA <FiArrowUpRight /></a></p></div>
          <div className="future-products">{products.map(item => { const Icon = item.icon; return <article className={'future-panel product-tile '+item.accent} key={item.id}><div className="tile-top"><Icon /><span>{item.eyebrow}</span><span className="tile-index">/{item.index}</span></div><h3>{item.title}</h3><strong className="tile-subtitle">{item.headline}</strong><p>{item.description}</p><div className="tag-row">{item.proof.map(tag => <span key={tag}>{tag}</span>)}</div><a className="inline-link" href={valkiria} target="_blank" rel="noopener noreferrer">Ecosistema ValkirIA <FiArrowUpRight /></a></article>; })}</div>
        </section>
        <section id="stack" className="section future-section">
          <div className="section-heading split-heading"><div><span className="eyebrow">04 / STACK</span><h2>Mi ecosistema técnico.</h2></div><p>Tecnologías organizadas por su aplicación real.</p></div>
          <div className="future-stack">{capabilities.map(item => { const Icon = item.icon; return <article className="future-panel stack-tile" key={item.title}><Icon /><h3>{item.title}</h3><p>{item.text}</p><div className="tag-row">{item.tools.map(tool => <span key={tool}>{tool}</span>)}</div></article>; })}</div>
        </section>
        <section id="technical-projects" className="section future-section technical-section">
          <div className="section-heading split-heading"><div><span className="eyebrow">OTROS PROYECTOS TÉCNICOS</span><h2>Exploración y práctica.</h2></div><p>Experiencias transversales de desarrollo, datos e integración, sin atribuirlas a una empresa concreta.</p></div>
          <div className="future-stack">{otherCases.map(item => { const Icon = item.icon; return <article className="future-panel stack-tile" key={item.index}><Icon /><h3>{item.title}</h3><p>{item.description}</p><div className="tag-row">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div></article>; })}</div>
          <a className="archive-link" href={github} target="_blank" rel="noopener noreferrer"><FiGithub /> Más proyectos en GitHub <FiArrowUpRight /></a>
        </section>
        <section id="education" className="section future-section">
          <div className="section-heading"><span className="eyebrow">05 / FORMACIÓN</span><h2>Aprendizaje continuo.</h2></div>
          <div className="profile-grid"><article className="future-panel"><span className="eyebrow">UTN · FACULTAD REGIONAL BUENOS AIRES</span><h3>Diplomatura en Python</h3><p>Aprobada en 2026 · 225 horas.</p></article><article className="future-panel"><span className="eyebrow">UNIVERSIDAD NACIONAL DE SANTIAGO DEL ESTERO</span><h3>Analista en Sistemas de Información</h3><p>Formación en sistemas, complementada con desarrollo Full Stack, datos y Business Intelligence.</p></article></div>
        </section>
        <Contact />
      </main>
      <footer className="site-footer"><div><a className="footer-brand" href="#inicio"><span>AS.</span><strong>Álvaro Soria</strong></a><p>Software · IA · Automatización</p></div><div className="footer-nav"><a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <FiArrowUpRight /></a><a href={github} target="_blank" rel="noopener noreferrer">GitHub <FiArrowUpRight /></a><a href={cv} download="CV-Alvaro-Soria.pdf">CV <FiDownload /></a></div><div className="footer-meta"><span>© {new Date().getFullYear()} Álvaro Soria</span><a href="#inicio">Volver arriba <FiArrowUpRight /></a></div></footer>
    </div>
  );
}
