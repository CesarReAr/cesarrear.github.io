// ============================================================
//  EDITA AQUÍ TU CONTENIDO — la web se genera a partir de esto
// ============================================================
const PORTFOLIO = {
  nombre: "César Real Ardite",
  rol: "Área Manager Retail · Formación de equipos · Herramientas con IA",
  ubicacion: "L'Hospitalet de Llobregat, Barcelona",
  email: "cesrear@gmail.com",
  // Pon tu foto en la carpeta img con este nombre. Si no existe, salen tus iniciales.
  foto: "img/foto.jpg",
  intro:
    "Más de 30 años en retail, de operario de almacén a Área Manager. Hoy convierto los datos de tienda en decisiones y construyo mis propias herramientas para que los equipos vendan más.",
  disponible: true,

  sobreMi: [
    "Empecé en 1994 en el almacén y he pasado por todos los puestos: jefe de almacén, responsable de tienda, coordinador de puntos de venta y, desde 2018, Área Manager en perfumería. Conozco el negocio desde todos los lados.",
    "Mi especialidad es revertir tiendas con bajo rendimiento: leer bien los KPIs (ticket medio, UPT, conversión), detectar el lastre a tiempo y formar a los responsables para que tomen decisiones con criterio.",
    "Psicólogo de formación y con un máster en IA aplicada, uno las dos cosas: las personas y la tecnología. Por eso desarrollo aplicaciones propias que ahorran horas de reporting cada semana.",
  ],

  cifras: [
    { valor: "30+", texto: "años en retail" },
    { valor: "45+", texto: "tiendas gestionadas" },
    { valor: "3", texto: "aplicaciones propias en uso o en desarrollo" },
  ],

  experiencia: [
    {
      periodo: "2018 — Actualidad",
      puesto: "Área Manager",
      empresa: "Perfumería · retail de belleza",
      descripcion:
        "Gestión de un área de tiendas, análisis de KPIs y planificación estratégica. Formación de responsables en análisis comercial y acciones para revertir resultados negativos.",
    },
    {
      periodo: "2010 — 2018",
      puesto: "Coordinador de Puntos de Venta",
      empresa: "Perfumería · retail de belleza",
      descripcion:
        "Coordinación comercial de los puntos de venta: seguimiento de KPIs, acompañamiento a responsables, campañas en tienda y aperturas.",
    },
    {
      periodo: "2005 — 2010",
      puesto: "Responsable de Tienda",
      empresa: "Perfumería · retail de belleza",
      descripcion: "Supervisión operativa y comercial del punto de venta. Formación de equipos, gestión de ventas y cumplimiento de objetivos.",
    },
    {
      periodo: "1998 — 2005",
      puesto: "Jefe de Almacén",
      empresa: "Perfumería · retail de belleza",
      descripcion: "Gestión logística y control de inventario. Optimización de procesos y soporte a tienda.",
    },
    {
      periodo: "1994 — 1998",
      puesto: "Operario de Almacén",
      empresa: "Perfumería · retail de belleza",
      descripcion: "Trabajo operativo, logística y apoyo en procesos internos.",
    },
  ],

  formacion: [
    "Licenciatura en Psicología Clínica",
    "Máster en Inteligencia Artificial Aplicada",
    "Grado Superior en Gestión y Administración de Empresas",
    "Curso de Digitalización y Transformación Digital",
  ],

  // categoria: "Aplicaciones", "Formación" o "Automatización" (sirven para los filtros)
  // enlace: deja "" si no quieres que salga el botón
  // imagen: opcional, ruta a una imagen en la carpeta img
  proyectos: [
    {
      titulo: "FARO",
      categoria: "Aplicaciones",
      estado: "En uso",
      descripcion:
        "Aplicación web de seguimiento de ventas para el área. KPIs diarios y mensuales vs año anterior, plan semanal por tienda, focos, promociones, fidelización y ranking. Multiusuario: coordinadores y dirección ven solo sus tiendas.",
      etiquetas: ["JavaScript", "Supabase", "Excel", "GitHub Pages"],
      enlace: "",
    },
    {
      titulo: "NEXO",
      categoria: "Aplicaciones",
      estado: "En desarrollo",
      descripcion:
        "Herramienta de control y optimización de personal: plantilla, contratos, ausencias, bolsa de horas, revisión de horas contra horarios y mapa de calor que cruza el personal con la venta.",
      etiquetas: ["Next.js", "Prisma", "SQLite", "Vitest"],
      enlace: "",
    },
    {
      titulo: "Inspector de Negocio IA",
      categoria: "Aplicaciones",
      estado: "En desarrollo",
      descripcion:
        "SaaS de diagnóstico para autónomos y pequeñas empresas: 40 preguntas en 8 áreas con pesos, informe con nivel por área y módulos operativos como presupuestos y facturación.",
      etiquetas: ["Next.js", "Prisma", "PostgreSQL", "IA"],
      enlace: "",
    },
    {
      titulo: "Es Belleza",
      categoria: "Formación",
      estado: "Proyecto propio",
      imagen: "img/eb-logo.png",
      descripcion:
        "Marca de formación para retail de belleza. Curso online de ventas en seis módulos, guía gratuita «Los 7 KPIs que necesitas dominar» y formación a medida para cadenas y equipos de área.",
      etiquetas: ["Formación", "Marca personal", "Curso online"],
      enlace: "",
    },
    {
      titulo: "Manual de formación de responsables",
      categoria: "Formación",
      estado: "Terminado",
      descripcion:
        "Programa en cinco bloques para responsables de tienda: el rol, KPIs y gestión de ventas, organización del tiempo, comunicación y liderazgo, y venta atenta. Con fichas y ejercicios prácticos.",
      etiquetas: ["Liderazgo", "KPIs", "Formación"],
      enlace: "",
    },
    {
      titulo: "Libro de formación en venta",
      categoria: "Formación",
      estado: "En escritura",
      descripcion:
        "Libro en seis capítulos sobre la venta en tienda: qué es vender, el cliente, la vendedora, la responsable y el equipo.",
      etiquetas: ["Libro", "Venta", "Equipos"],
      enlace: "",
    },
    {
      titulo: "Rapports automáticos con IA",
      categoria: "Automatización",
      estado: "En uso",
      descripcion:
        "A partir de los Excel de seguimiento genero el rapport diario del área y un PDF por tienda: KPIs vs año anterior en semáforo, contexto de la semana (tiempo, festivos) y acciones concretas.",
      etiquetas: ["Claude", "Excel", "PDF"],
      enlace: "",
    },
    {
      titulo: "Plan de transformación digital",
      categoria: "Automatización",
      estado: "Terminado",
      descripcion:
        "Propuesta para digitalizar la gestión comercial del área: qué procesos automatizar, con qué herramientas y en qué orden.",
      etiquetas: ["Estrategia", "Digitalización"],
      enlace: "",
    },
  ],

  habilidades: {
    "Gestión retail": ["Liderazgo y motivación de equipos", "Reversión de tiendas", "Planificación comercial y operativa", "Formación de responsables"],
    "Datos": ["KPIs: ticket medio, UPT, conversión", "Análisis vs año anterior", "Excel avanzado", "Dashboards y reporting"],
    "Tecnología": ["IA aplicada al retail", "Desarrollo de aplicaciones web", "Supabase · Next.js · Prisma", "Microsoft 365"],
  },

  redes: [
    { nombre: "LinkedIn", url: "https://www.linkedin.com/in/cesarreal-retail/" },
    { nombre: "GitHub", url: "https://github.com/CesarReAr" },
    { nombre: "Email", url: "mailto:cesrear@gmail.com" },
  ],
};
