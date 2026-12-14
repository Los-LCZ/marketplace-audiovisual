/*
 * Datos de la plantilla de precios (/precios). Todo el texto, los precios y los límites viven aquí:
 * para reutilizar la página en otro producto basta con editar este archivo.
 *
 * Precios en USD mensuales. El precio anual se calcula con `billing.annualDiscount`
 * (o con `annualMonthly` si un plan necesita una cifra exacta).
 */

export type Segment = "individual" | "business";
export type Billing = "monthly" | "annual";

export type Feature = {
  text: string;
  /** false: se muestra tachado, como algo que el plan no incluye. */
  included?: boolean;
  /** Etiqueta pequeña al lado del texto, por ejemplo "Ilimitado". */
  tag?: string;
};

export type CreditOption = {
  credits: number;
  monthly: number;
  annualMonthly?: number;
};

export type Plan = {
  id: string;
  segment: Segment;
  name: string;
  description: string;
  /** null = precio a medida ("Contactar ventas"). */
  monthly: number | null;
  annualMonthly?: number;
  /** Créditos al mes. null = sin créditos mensuales. */
  credits: number | null;
  /** Si existe, la tarjeta muestra un selector de créditos y el precio sale de la opción elegida. */
  creditOptions?: CreditOption[];
  /** Precio por asiento: la tarjeta muestra un selector de asientos. */
  perSeat?: { min: number; max: number; creditsPerSeat: number };
  highlight?: boolean;
  badge?: string;
  /** Prefijo del precio, por ejemplo "Desde". */
  pricePrefix?: string;
  cta: { label: string; href: string };
  featuresTitle?: string;
  features: Feature[];
  models?: string[];
};

export type CellValue = boolean | string;
export type ComparisonRow = { label: string; hint?: string; values: Record<string, CellValue> };
export type ComparisonGroup = { title: string; rows: ComparisonRow[] };

export type CreditCost = {
  kind: "image" | "video" | "audio";
  model: string;
  detail: string;
  credits: number;
  unit: string;
};

export type Faq = { q: string; a: string };

export const brand = {
  name: "Prisma",
  suffix: "AI",
  homeHref: "/precios",
  nav: [
    { label: "Explorar", href: "#planes" },
    { label: "Comparar", href: "#comparar" },
    { label: "Créditos", href: "#creditos" },
    { label: "Preguntas", href: "#preguntas" },
  ],
  signIn: { label: "Ingresar", href: "/login" },
  cta: { label: "Empezar gratis", href: "/registro" },
};

/** Mensajes de la barra superior (se repiten en un marquee lento). */
export const announcements = [
  "Ahorra 20 % con facturación anual",
  "Acceso inmediato después de pagar",
  "Cancela cuando quieras",
];

export const hero = {
  title: "Elige cuánto quieres crear",
  subtitle:
    "Un plan para cada ritmo de trabajo. Todos los créditos sirven para imagen, video y audio, y puedes cambiar de plan cuando quieras.",
};

export const billing = {
  currency: "USD",
  locale: "en-US",
  annualDiscount: 0.2,
  labels: { monthly: "Mensual", annual: "Anual" },
};

export const segments: { id: Segment; label: string }[] = [
  { id: "individual", label: "Individual" },
  { id: "business", label: "Equipos y empresas" },
];

export const plans: Plan[] = [
  {
    id: "free",
    segment: "individual",
    name: "Free",
    description: "Para probar los modelos antes de pagar.",
    monthly: 0,
    credits: null,
    cta: { label: "Crear cuenta gratis", href: "/registro" },
    features: [
      { text: "Créditos de bienvenida al registrarte" },
      { text: "1 generación a la vez" },
      { text: "Modelos de imagen básicos" },
      { text: "Marca de agua en los resultados", included: false },
      { text: "Uso comercial", included: false },
    ],
  },
  {
    id: "starter",
    segment: "individual",
    name: "Starter",
    description: "Para quien publica contenido cada semana.",
    monthly: 19,
    credits: 270,
    cta: { label: "Elegir Starter", href: "/registro?plan=starter" },
    features: [
      { text: "2 videos y 4 imágenes en paralelo" },
      { text: "Uso comercial" },
      { text: "Modelos seleccionados de imagen y video" },
      { text: "Sin marca de agua" },
      { text: "Historial de 90 días" },
    ],
    models: ["Imagen Pro"],
  },
  {
    id: "plus",
    segment: "individual",
    name: "Plus",
    description: "Para creadores que producen video a diario.",
    monthly: 59,
    credits: 1200,
    highlight: true,
    badge: "Bestseller",
    cta: { label: "Elegir Plus", href: "/registro?plan=plus" },
    featuresTitle: "Todo lo de Starter, y además:",
    features: [
      { text: "6 videos y 8 imágenes en paralelo" },
      { text: "Acceso a todos los modelos", tag: "Todos" },
      { text: "Control de cuadro inicial y final" },
      { text: "Lipsync y personajes consistentes" },
      { text: "Cola prioritaria" },
    ],
    models: ["Imagen Pro", "Video 2.1", "Lipsync"],
  },
  {
    id: "ultra",
    segment: "individual",
    name: "Ultra",
    description: "Para estudios y producción de alto volumen.",
    monthly: 129,
    credits: 3000,
    pricePrefix: "Desde",
    creditOptions: [
      { credits: 3000, monthly: 129 },
      { credits: 6000, monthly: 249 },
      { credits: 9000, monthly: 359 },
    ],
    cta: { label: "Elegir Ultra", href: "/registro?plan=ultra" },
    featuresTitle: "Todo lo de Plus, y además:",
    features: [
      { text: "8 videos y 8 imágenes en paralelo" },
      { text: "Generaciones de imagen ilimitadas", tag: "Ilimitado" },
      { text: "Acceso anticipado a modelos nuevos" },
      { text: "Exportación en 4K" },
      { text: "Soporte prioritario por chat" },
    ],
    models: ["Todos los modelos", "Acceso anticipado"],
  },
  {
    id: "team",
    segment: "business",
    name: "Team",
    description: "Para equipos pequeños que comparten proyectos.",
    monthly: 39,
    credits: null,
    perSeat: { min: 2, max: 50, creditsPerSeat: 800 },
    cta: { label: "Crear equipo", href: "/registro?plan=team" },
    features: [
      { text: "Bolsa de créditos compartida" },
      { text: "Espacios de trabajo y carpetas compartidas" },
      { text: "Todos los modelos de Plus" },
      { text: "Facturación centralizada" },
      { text: "Roles de miembro y administrador" },
    ],
    models: ["Todos los modelos"],
  },
  {
    id: "scale",
    segment: "business",
    name: "Scale",
    description: "Para agencias con varios clientes y flujos.",
    monthly: 79,
    credits: null,
    highlight: true,
    badge: "Most wanted",
    perSeat: { min: 5, max: 200, creditsPerSeat: 2000 },
    cta: { label: "Elegir Scale", href: "/registro?plan=scale" },
    featuresTitle: "Todo lo de Team, y además:",
    features: [
      { text: "Inicio de sesión único (SSO)" },
      { text: "Controles de administrador y límites por miembro" },
      { text: "Registro de actividad" },
      { text: "Generaciones de imagen ilimitadas", tag: "Ilimitado" },
      { text: "Soporte prioritario" },
    ],
    models: ["Todos los modelos", "Acceso anticipado"],
  },
  {
    id: "enterprise",
    segment: "business",
    name: "Enterprise",
    description: "Para organizaciones con requisitos propios.",
    monthly: null,
    credits: null,
    cta: { label: "Contactar ventas", href: "mailto:ventas@example.com" },
    featuresTitle: "Todo lo de Scale, y además:",
    features: [
      { text: "Volumen de créditos a medida" },
      { text: "Acuerdo de nivel de servicio (SLA)" },
      { text: "Modelos privados y ajustados a tu marca" },
      { text: "Revisión de seguridad y contrato propio" },
      { text: "Gerente de cuenta dedicado" },
    ],
  },
];

export const comparison: Record<Segment, { columns: string[]; groups: ComparisonGroup[] }> = {
  individual: {
    columns: ["free", "starter", "plus", "ultra"],
    groups: [
      {
        title: "Créditos y trabajos en paralelo",
        rows: [
          { label: "Créditos al mes", values: { free: "—", starter: "270", plus: "1.200", ultra: "3.000–9.000" } },
          { label: "Videos en paralelo", values: { free: "1", starter: "2", plus: "6", ultra: "8" } },
          { label: "Imágenes en paralelo", values: { free: "1", starter: "4", plus: "8", ultra: "8" } },
          { label: "Lipsync en paralelo", values: { free: false, starter: "1", plus: "3", ultra: "4" } },
          { label: "Personajes guardados", values: { free: false, starter: "2", plus: "10", ultra: "Ilimitados" } },
        ],
      },
      {
        title: "Modelos",
        rows: [
          { label: "Modelos de imagen básicos", values: { free: true, starter: true, plus: true, ultra: true } },
          { label: "Modelos de video", values: { free: false, starter: "Seleccionados", plus: "Todos", ultra: "Todos" } },
          { label: "Imagen ilimitada", values: { free: false, starter: false, plus: false, ultra: true } },
          { label: "Acceso anticipado", values: { free: false, starter: false, plus: false, ultra: true } },
        ],
      },
      {
        title: "Funciones",
        rows: [
          { label: "Cuadro inicial y final", values: { free: false, starter: false, plus: true, ultra: true } },
          { label: "Exportación 4K", values: { free: false, starter: false, plus: false, ultra: true } },
          { label: "Cola prioritaria", values: { free: false, starter: false, plus: true, ultra: true } },
          { label: "Uso comercial", values: { free: false, starter: true, plus: true, ultra: true } },
          { label: "Sin marca de agua", values: { free: false, starter: true, plus: true, ultra: true } },
        ],
      },
    ],
  },
  business: {
    columns: ["team", "scale", "enterprise"],
    groups: [
      {
        title: "Créditos y trabajos en paralelo",
        rows: [
          { label: "Créditos por asiento", values: { team: "800", scale: "2.000", enterprise: "A medida" } },
          { label: "Créditos compartidos", values: { team: true, scale: true, enterprise: true } },
          { label: "Videos en paralelo por asiento", values: { team: "6", scale: "8", enterprise: "A medida" } },
          { label: "Imágenes en paralelo por asiento", values: { team: "8", scale: "8", enterprise: "A medida" } },
        ],
      },
      {
        title: "Administración y seguridad",
        rows: [
          { label: "Roles y permisos", values: { team: true, scale: true, enterprise: true } },
          { label: "SSO", values: { team: false, scale: true, enterprise: true } },
          { label: "Límites por miembro", values: { team: false, scale: true, enterprise: true } },
          { label: "Registro de actividad", values: { team: false, scale: true, enterprise: true } },
          { label: "SLA", values: { team: false, scale: false, enterprise: true } },
        ],
      },
      {
        title: "Modelos y funciones",
        rows: [
          { label: "Todos los modelos", values: { team: true, scale: true, enterprise: true } },
          { label: "Imagen ilimitada", values: { team: false, scale: true, enterprise: true } },
          { label: "Modelos privados", values: { team: false, scale: false, enterprise: true } },
          { label: "Uso comercial sin marca de agua", values: { team: true, scale: true, enterprise: true } },
        ],
      },
    ],
  },
};

export const creditCosts: CreditCost[] = [
  { kind: "image", model: "Imagen rápida", detail: "1024 × 1024", credits: 1, unit: "imagen" },
  { kind: "image", model: "Imagen Pro", detail: "2048 × 2048", credits: 3, unit: "imagen" },
  { kind: "video", model: "Video 2.1", detail: "720p · 5 s", credits: 10, unit: "clip" },
  { kind: "video", model: "Video 2.1", detail: "1080p · 5 s", credits: 20, unit: "clip" },
  { kind: "video", model: "Video 2.1", detail: "1080p · 10 s", credits: 40, unit: "clip" },
  { kind: "audio", model: "Lipsync", detail: "Hasta 10 s", credits: 8, unit: "clip" },
];

export const creditRules = [
  {
    title: "Se renuevan cada mes",
    body: "Los créditos del plan se recargan en tu fecha de facturación. Los que no uses no pasan al mes siguiente.",
  },
  {
    title: "Paquetes extra que no vencen",
    body: "Si te quedas sin créditos puedes comprar paquetes adicionales. Esos créditos duran 12 meses.",
  },
  {
    title: "Si falla, no pagas",
    body: "Cuando una generación falla por un error nuestro, los créditos vuelven a tu saldo automáticamente.",
  },
];

export const faqs: Faq[] = [
  {
    q: "¿Cómo funciona la facturación anual?",
    a: "Pagas los 12 meses por adelantado con un 20 % de descuento. Los créditos se siguen entregando cada mes, no todos juntos.",
  },
  {
    q: "¿Puedo cancelar cuando quiera?",
    a: "Sí. Al cancelar conservas el plan hasta el final del período que ya pagaste y después pasas a Free. No hay cargos por cancelar.",
  },
  {
    q: "¿Qué pasa con los créditos que no uso?",
    a: "Los créditos del plan vencen al final de cada ciclo mensual. Los paquetes extra que compres aparte duran 12 meses.",
  },
  {
    q: "¿Puedo usar lo que genero con fines comerciales?",
    a: "Desde Starter, sí: todo lo que generes es tuyo y puedes usarlo en proyectos de clientes, anuncios y productos. En Free los resultados llevan marca de agua y son solo para uso personal.",
  },
  {
    q: "¿Puedo cambiar de plan a mitad de mes?",
    a: "Sí. Si subes de plan, el cambio es inmediato y pagas la diferencia prorrateada. Si bajas, el cambio se aplica en la siguiente renovación.",
  },
  {
    q: "¿Qué medios de pago aceptan?",
    a: "Tarjetas de crédito y débito internacionales. Los planes Enterprise también pueden pagar por transferencia con factura.",
  },
];

export const closing = {
  title: "¿Necesitas algo a medida?",
  body: "Si tu equipo genera a gran escala o necesita contratos propios, armamos un plan contigo.",
  cta: { label: "Hablar con ventas", href: "mailto:ventas@example.com" },
};
