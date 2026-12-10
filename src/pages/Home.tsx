import { useEffect, useRef, useState } from 'react';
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
  ['experience', 'Experiencia'],
  ['products', 'Proyectos'],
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
    title: 'Gestión de IT e innovación industrial',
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
    tools: ['JavaScript', 'TypeScript', 'React', 'Vite', 'Node.js', 'Express', 'Sequelize', 'Python', 'REST', 'React Native', 'Expo', 'Capacitor', 'HTML', 'CSS', 'Tailwind', 'MERN'],
  },
  {
    icon: FiCpu,
    title: 'IA y agentes',
    text: 'Agentes especializados, modelos locales y automatización asistida.',
    tools: ['MCP', 'RAG', 'Qdrant', 'Embeddings', 'LLM', 'Ollama', 'OpenAI', 'YOLO', 'Orquestación de agentes', 'Memoria persistente'],
  },
  {
    icon: FiDatabase,
    title: 'Datos y BI',
    text: 'Modelado, consultas, indicadores y visualización.',
    tools: ['Power BI', 'DAX', 'Power Query', 'SQL Server', 'MySQL/MariaDB', 'PostgreSQL', 'Redis', 'MongoDB', 'pandas', 'ETL', 'Excel avanzado'],
  },
  {
    icon: FiMessageSquare,
    title: 'Integraciones',
    text: 'Conexión entre ERP, mensajería, pagos y servicios.',
    tools: ['Odoo 18', 'n8n', 'WhatsApp API', 'Mercado Pago', 'REST APIs', 'JSON-RPC', 'Webhooks', 'SMTP', 'OAuth', 'APIs sociales'],
  },
  {
    icon: FiServer,
    title: 'Infraestructura',
    text: 'Deploy, entornos, servidores y operación técnica.',
    tools: ['Docker', 'Compose', 'Linux', 'VPS', 'Cloudflare', 'Git/GitHub', 'GitHub Actions', 'Caddy', 'Nginx', 'PM2', 'HTTPS', 'CI/CD', 'Monitoreo', 'Respaldos'],
  },
];

function Contact() {
  const [state, handleSubmit] = useForm('xyzgyvpp');

  return (
    <section id="contact" className="section contact-section">
      <div className="contact-copy">
        <span className="eyebrow">06 / CONTACTO</span>
        <h2>Contacto</h2>
        <p>Consultas profesionales y contacto directo.</p>
        <div className="contact-links"><a href="mailto:alvarosoria.26@gmail.com"><FiMessageSquare aria-hidden="true" /> alvarosoria.26@gmail.com <FiArrowUpRight aria-hidden="true" /></a>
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
          <div className="form-heading"><span>ENVIAR MENSAJE</span><small>Respuesta por email</small></div>
          <label htmlFor="name">Nombre</label>
          <input id="name" name="name" autoComplete="name" placeholder="Tu nombre" required />
          <ValidationError prefix="Nombre" field="name" errors={state.errors} />
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" placeholder="nombre@empresa.com" required />
          <ValidationError prefix="Email" field="email" errors={state.errors} />
          <label htmlFor="message">Mensaje</label>
          <textarea id="message" name="message" rows={5} placeholder="Escribí tu mensaje." required />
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


const brandAssets = '/brand/valkiria/';
const productAssets: Record<string, {image: string; url: string; kind: string; preview?: string}> = {
  erp: {image:'valkiria-erp.png',url:'https://valkiria.tech/productos/valkiria-erp',kind:'ERP industrial'},
  trainia: {image:'trainia-club.png',url:'https://valkiria.tech/productos/trainia-club',kind:'SaaS deportivo'},
  one: {image:'valkiria-one.png',url:'https://valkiria.tech/productos/valkiria-one',kind:'IA y CRM'},
  pulse: {image:'valkiria-pulse-logo2.png',url:'https://valkiria.tech/productos/valkiria-pulse',kind:'Automatización de redes',preview:'valkiria-pulse-preview.png'},
  valky: {image:'valky-core-concept.svg',url:'https://valkiria.tech/',kind:'Infraestructura de agentes'},
};
const additionalExperience = [
  {company:'Trabajo en Digital',role:'Extracción de datos',date:'Ago 2024 – Sep 2024',description:'Scraping y automatización de extracción de datos con Python, BeautifulSoup y APIs.'},
  {company:'Freelance',role:'Desarrollador web Full Stack',date:'Jul 2022 – Ago 2024',description:'Aplicación Full Stack MERN para gestión de seguros.'},
  {company:'Meriskill',role:'Analista de datos',date:'Feb 2024 – Abr 2024',description:'Proyectos de RR. HH., Machine Learning con Python y dashboards ejecutivos.'},
  {company:'No Country',role:'Analista de datos',date:'Ene 2024 – Mar 2024',description:'Análisis financiero con Yahoo Finance, preparación de datos y Power BI.'},
  {company:'Freelance IT',role:'Soporte técnico e infraestructura',date:'2016 – 2023',description:'Reparación de equipos, cableado estructurado, redes, routers e infraestructura.'},
  {company:'Pixelado Estudio',role:'Diseño y comunicación digital',date:'2010 – 2023',description:'Diseño gráfico, marketing digital, community management y analítica web.'},
];
const certifications = [
  {title:'Google Data Analytics',institution:'Google'},
  {title:'Excel avanzado, Power BI y SQL',institution:'UTN'},
  {title:'Business Intelligence Foundation',institution:''},
  {title:'Inteligencia Artificial y Power BI',institution:'IBM'},
  {title:'Programador Web Full Stack',institution:'Digital House'},
  {title:'Programador Frontend',institution:'Oracle'},
  {title:'Analista en Ciencia de Datos Jr.',institution:'Argentina Programa'},
  {title:'Marketing Digital',institution:'Digital House'},
  {title:'Scrum y metodologías ágiles',institution:'CEFCET / UNSE'},
];
const publicProjects = [
  {title:'Psisomos',description:'Gestión de profesionales, pacientes, membresías y exportaciones con React, TypeScript, Tailwind, Node.js, Express, Sequelize y MySQL.'},
  {title:'Automatización de cobranzas',description:'Flujos n8n para identificar cuentas pendientes, recuperar documentación y generar comunicaciones con control de duplicados.'},
];
const galleryProducts = [
  ...products.filter(item => item.id !== 'valky'),
  {id:'pulse',index:'04',eyebrow:'SOCIAL AUTOMATION',title:'ValkirIA PULSE',headline:'Automatización de contenidos y redes sociales.',description:'Calendarios editoriales, publicación programada e integraciones OAuth/API con redes sociales. En desarrollo.',proof:['OAuth','APIs sociales','Calendarios','Automatización'],accent:'violet',icon:FiActivity},
  ...products.filter(item => item.id === 'valky'),
];

function ProductGallery() {
  const track = useRef<HTMLDivElement>(null);
  const requested = useRef<number | null>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const node = track.current;
    if (!node) return;
    let timer: ReturnType<typeof setTimeout>;
    const update = () => {
      const bounds = node.getBoundingClientRect();
      const slides = Array.from(node.children);
      const intended = requested.current;
      if (intended !== null && slides[intended]) {
        const box = slides[intended].getBoundingClientRect();
        if (box.left >= bounds.left - 2 && box.right <= bounds.right + 2) {
          setActive(intended);
          requested.current = null;
          return;
        }
      }
      requested.current = null;
      if (node.scrollLeft >= node.scrollWidth - node.clientWidth - 2 && node.scrollLeft > 2) {
        setActive(slides.length - 1);
        return;
      }
      let nearest = 0;
      let distance = Infinity;
      slides.forEach((item,index) => {
        const delta = Math.abs(item.getBoundingClientRect().left - bounds.left);
        if (delta < distance) { nearest = index; distance = delta; }
      });
      setActive(nearest);
    };
    const onScroll = () => { clearTimeout(timer); timer = setTimeout(update, 150); };
    const onManual = () => { requested.current = null; };
    node.addEventListener('scroll', onScroll, {passive:true});
    node.addEventListener('pointerdown', onManual, {passive:true});
    node.addEventListener('wheel', onManual, {passive:true});
    const observer = new ResizeObserver(onScroll);
    observer.observe(node);
    return () => { clearTimeout(timer); node.removeEventListener('scroll', onScroll); node.removeEventListener('pointerdown', onManual); node.removeEventListener('wheel', onManual); observer.disconnect(); };
  }, []);
  const go = (index: number) => {
    const node = track.current;
    if (!node) return;
    const next = (index + galleryProducts.length) % galleryProducts.length;
    const child = node.children[next];
    if (!child) return;
    const box = child.getBoundingClientRect();
    const bounds = node.getBoundingClientRect();
    const target = Math.max(0, Math.min(node.scrollWidth-node.clientWidth, node.scrollLeft + box.left - bounds.left));
    requested.current = next;
    setActive(next);
    if (Math.abs(target - node.scrollLeft) < 2) return;
    node.scrollTo({left:target,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  };
  return <div className="product-carousel" role="region" aria-label="Proyectos ValkirIA" aria-roledescription="carrusel" data-motion-paused={paused}>
    <div className="carousel-atmosphere" aria-hidden="true"><i/><i/><i/></div>
    <div className="carousel-toolbar">
      <span className="carousel-count" aria-live="polite">{String(active+1).padStart(2,'0')} / {String(galleryProducts.length).padStart(2,'0')} <span>{galleryProducts[active].title}</span></span>
      <div className="carousel-controls"><button className="motion-control" type="button" onClick={()=>setPaused(p=>!p)}>{paused?'Animar fondo':'Pausar fondo'}</button><button type="button" aria-label="Proyecto anterior" onClick={()=>go(active-1)}><FiArrowRight className="previous-arrow" aria-hidden="true"/></button><button type="button" aria-label="Proyecto siguiente" onClick={()=>go(active+1)}><FiArrowRight aria-hidden="true"/></button></div>
    </div>
    <div className="project-track" ref={track} tabIndex={0} role="group" aria-label="Deslizar proyectos" onKeyDown={e=>{if(e.target!==e.currentTarget)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(active+(e.key==='ArrowRight'?1:-1));}}}>
      {galleryProducts.map((item,index)=>{
        const asset=productAssets[item.id];
        return <article className={'project-slide feature-'+item.id+(active===index?' is-current':index<active?' is-before':' is-after')} key={item.id} role="group" aria-roledescription="diapositiva" aria-label={(index+1)+' de '+galleryProducts.length+': '+item.title}>
          <div className="project-card" onFocus={()=>setActive(index)}>
            <a className="project-visual" href={asset.url} target="_blank" rel="noopener noreferrer" aria-label={'Información de '+item.title}>
              <div className="project-image-stage"><img src={brandAssets+asset.image} alt={item.id==='valky'?'Ilustración conceptual de nodos y agentes conectados':item.title} loading="lazy" decoding="async" /></div>
              <span className="project-visual-link"><FiArrowUpRight aria-hidden="true" /></span>
            </a>
            <div className="project-description">
              <span className="eyebrow">{asset.kind}</span><h3>{item.title}</h3>
              <p className="project-headline">{item.headline}</p><p className="project-summary">{item.description}</p>
              <div className="tag-row">{item.proof.map(tag=><span key={tag}>{tag}</span>)}</div>
              <a className="inline-link" href={asset.url} target="_blank" rel="noopener noreferrer">{item.id==='valky'?'Sitio de ValkirIA':'Información del proyecto'} <FiArrowUpRight aria-hidden="true" /></a>
              {asset.preview && <details className="project-preview"><summary>Vista previa</summary><img src={brandAssets+asset.preview} alt="Vista previa oficial de ValkirIA PULSE" loading="lazy" decoding="async"/></details>}
            </div>
          </div>
        </article>
      })}

    </div>
    <div className="carousel-markers" aria-label="Elegir proyecto">{galleryProducts.map((item,index)=><button type="button" key={item.id} onClick={()=>go(index)} aria-label={'Ir a '+item.title} aria-current={active===index?'true':undefined}><span/></button>)}</div>
  </div>;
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
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const elements = document.querySelectorAll('.dual-section,.chapter-heading,.career-history,.education-list,.certificate-list,.contact-copy');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('section-arrived');
          observer.unobserve(entry.target);
        }
      });
    }, {threshold:0.12});
    elements.forEach(el=>observer.observe(el));
    return ()=>observer.disconnect();
  }, []);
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
  return (
    <div className="editorial-portfolio"><div className="reading-progress" aria-hidden="true" />
      <a className="skip-link" href="#main">Saltar al contenido</a>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#inicio" aria-label="Álvaro Soria, inicio"><span className="brand-name">Álvaro Soria</span></a>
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
              <h1>Álvaro Soria</h1>
              <p className="hero-lead">Desarrollo Full Stack · IA aplicada<br /><em>Automatización · Datos · Infraestructura</em></p>
              <p className="hero-description">Analista en Sistemas de Información. Desarrollo de aplicaciones web y móviles, sistemas industriales, agentes de IA, integraciones y arquitectura de software.</p>
              <div className="hero-actions"><a className="button primary" href="#experience">Experiencia profesional <FiArrowRight aria-hidden="true" /></a><a className="button ghost" href={cv} download="CV-Alvaro-Soria.pdf"><FiDownload aria-hidden="true" /> Descargar CV</a><a className="inline-link" href={cv} target="_blank" rel="noopener noreferrer">Ver PDF <FiArrowUpRight aria-hidden="true" /></a></div>
              <div className="hero-social"><a href={valkiria} target="_blank" rel="noopener noreferrer"><FiGlobe aria-hidden="true" /> ValkirIA</a><a href={linkedin} target="_blank" rel="noopener noreferrer"><FiLinkedin aria-hidden="true" /> LinkedIn</a><a href={github} target="_blank" rel="noopener noreferrer"><FiGithub aria-hidden="true" /> GitHub</a></div>
            </div>
            <div className="portrait-stage"><div className="portrait-orbit" aria-hidden="true" /><div className="portrait-frame"><img src={portrait} alt="Álvaro Soria" fetchPriority="high" /></div></div>
            <div className="hero-index"><span>Córdoba, Argentina · Inglés B1</span><a href="#about">Perfil profesional <FiArrowRight aria-hidden="true" /></a></div>
          </div>
        </section>
        <section id="about" className="section dual-section">
          <div className="section-intro"><span className="eyebrow">01 / PERFIL</span><h2>Perfil profesional</h2><p>Desarrollo de software, automatización, IA, datos e infraestructura. Experiencia industrial, gestión técnica y dirección de productos.</p></div>
          <div className="dual-paths">
            <article className="path corporate-path"><span className="path-type"><FiLayers aria-hidden="true" /> EXPERIENCIA LABORAL</span><h3>CAPEMI</h3><strong>Responsable de IT · Innovación y Calidad</strong><p>Digitalización industrial, integración ERP, datos, infraestructura y mejora continua.</p><a className="inline-link" href="#experience">Experiencia profesional <FiArrowUpRight aria-hidden="true" /></a></article>
            <article className="path owner-path"><span className="path-type"><FiCpu aria-hidden="true" /> DIRECCIÓN DE PRODUCTO</span><h3>ValkirIA Project</h3><strong>Director &amp; Owner</strong><p>Dirección, arquitectura y desarrollo de productos SaaS e inteligencia artificial.</p><a className="inline-link" href="#products">Ver proyectos <FiArrowUpRight aria-hidden="true" /></a></article>
          </div>
        </section>
        <section id="experience" className="section chapter corporate-chapter">
          <div className="chapter-heading"><div><span className="eyebrow">02 / CAPEMI · EXPERIENCIA PROFESIONAL</span><h2>Experiencia profesional</h2></div><div className="chapter-note"><p>CAPEMI · Responsable de IT · Innovación y Calidad. Desde septiembre de 2024; anteriormente Analista de Desarrollo y Datos.</p><a className="inline-link" href={capemi} target="_blank" rel="noopener noreferrer">CAPEMI <FiArrowUpRight aria-hidden="true" /></a></div></div>
          <div className="filter-bar" role="group" aria-label="Filtrar proyectos de CAPEMI">{filters.map(item => <button type="button" key={item.id} aria-pressed={filter === item.id} onClick={() => { setFilter(item.id); setExpanded(false); }}>{item.label}</button>)}</div>
          <p className="result-count" aria-live="polite">{visible.length} de {matches.length} proyectos · Seleccioná un caso para conocerlo</p>
          <CaseList items={visible} />
          {matches.length > 6 && <button type="button" className="button ghost more-cases" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? 'Ver menos' : 'Ver todos los proyectos'} <FiArrowRight aria-hidden="true" /></button>}
          <div className="career-history"><h3>Trayectoria anterior</h3><div className="career-list">{additionalExperience.map(item=><article className="career-entry" key={item.company+item.role}><time>{item.date}</time><div><h4>{item.company}</h4><strong>{item.role}</strong><p>{item.description}</p></div></article>)}</div></div>
        </section>
        <section id="products" className="venture-section">
          <div className="section venture-inner">
            <div className="chapter-heading"><div><span className="eyebrow">03 / PROYECTOS</span><h2>ValkirIA Project</h2><p className="role-subtitle">Director &amp; Owner · 2026 – actualidad</p></div><div className="chapter-note"><a className="valkiria-site-link" href={valkiria} target="_blank" rel="noopener noreferrer"><img src={brandAssets+'valkiria-project-wordmark.svg'} alt="ValkirIA Project" loading="lazy" decoding="async"/><FiArrowUpRight aria-hidden="true" /></a></div></div>
            <ProductGallery />
            <div className="additional-projects"><h3>Otros desarrollos</h3>{publicProjects.map(item=><article key={item.title}><h4>{item.title}</h4><p>{item.description}</p></article>)}</div>
          </div>
        </section>
        <section id="stack" className="section chapter stack-section">
          <div className="chapter-heading"><div><span className="eyebrow">04 / TECNOLOGÍAS</span><h2>Competencias técnicas</h2></div><div className="chapter-note"><p>Desarrollo, datos, IA, automatización, infraestructura y seguridad.</p></div></div>
          <div className="stack-table">{capabilities.map(item => { const Icon = item.icon; return <article className="stack-row" key={item.title}><div className="stack-heading"><Icon aria-hidden="true" /><div><h3>{item.title}</h3><p>{item.text}</p></div></div><div className="tag-row">{item.tools.map(tool => <span key={tool}>{tool}</span>)}</div></article>; })}</div>
          <details className="technical-details"><summary>Otros proyectos técnicos y exploraciones <span aria-hidden="true">+</span></summary><CaseList items={otherCases} /><a className="inline-link" href={github} target="_blank" rel="noopener noreferrer"><FiGithub aria-hidden="true" /> Más proyectos en GitHub <FiArrowUpRight aria-hidden="true" /></a></details>
        </section>
        <section id="education" className="section chapter education-section">
          <div className="section-intro"><span className="eyebrow">05 / FORMACIÓN</span><h2>Educación y certificaciones</h2></div>
          <div className="education-list"><article><span className="eyebrow">2014 – 2022</span><h3>Analista en Sistemas de Información</h3><p>Universidad Nacional de Santiago del Estero</p></article><article><span className="eyebrow">2026 · 225 horas</span><h3>Diplomatura en Python</h3><p>UTN · Facultad Regional Buenos Aires · Aprobada.</p></article></div>
          <h3 className="certificate-heading">Certificaciones y formación complementaria</h3>
          <div className="certificate-list">{certifications.map(item=><article key={item.title}><FiCheckCircle aria-hidden="true"/><div><h4>{item.title}</h4>{item.institution&&<p>{item.institution}</p>}</div></article>)}</div>
          <div className="language-row"><strong>Idiomas</strong><span>Español · Inglés B1 (intermedio técnico)</span></div>
        </section>
        <Contact />
      </main>
      <footer className="site-footer"><div className="footer-inner"><div><a className="brand" href="#inicio"><span>Álvaro Soria</span></a><p>Software · IA · Automatización</p></div><div className="footer-nav"><a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <FiArrowUpRight /></a><a href={github} target="_blank" rel="noopener noreferrer">GitHub <FiArrowUpRight /></a><a href={cv} download="CV-Alvaro-Soria.pdf">CV <FiDownload /></a></div><span className="footer-copy">© {new Date().getFullYear()} Álvaro Soria</span></div></footer>
    </div>
  );
}
