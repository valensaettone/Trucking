import type { Client } from "../lib/client";

// Source: lites.com.mx (services, process, "Desde 2020", MTY/NYC/MAD/SHA
// routes, WhatsApp and email), Google Maps (office address) and the Dos
// Puertas reply (23/11/2026). A forwarder: no second door.
const client: Client = {
  slug: "Lites_Logistics",
  locale: "es",
  lang: "es-MX",
  name: "Lites",
  legalName: "Lites Logistics LLC",
  website: "https://lites.com.mx",

  // Mark copied from their site; wordmark set in the same spirit.
  logo: { width: 700, height: 79 },
  // Their site's green. Technical, direct type for a forwarder that sells
  // speed and a real person on the phone.
  theme: { accent: "#39ff7e", type: "geist" },

  seo: {
    title: "Lites Logistics — Freight forwarding internacional desde Monterrey",
    description:
      "Freight forwarding aéreo, marítimo y terrestre, On-Board Courier, agencia aduanal y última milla desde Monterrey, con contacto directo y respuesta en horas.",
  },

  hero: {
    media: {
      kind: "map",
      places: {
        mty: { label: "Monterrey", lon: -100.3161, lat: 25.6866, base: true, side: "bottom" },
        nyc: { label: "Nueva York", lon: -74.006, lat: 40.7128, side: "top" },
        mad: { label: "Madrid", lon: -3.7038, lat: 40.4168, side: "bottom" },
        sha: { label: "Shanghái", lon: 121.4737, lat: 31.2304, side: "left" },
      },
      routes: [
        ["mty", "nyc"],
        ["mty", "mad"],
        ["mty", "sha"],
      ],
    },
    label: "Lites Logistics",
    eyebrow: "Monterrey, Nuevo León — México",
    title: "Movemos tu carga al mundo.",
    lede: "Freight forwarding, On-Board Courier, agencia aduanal y última milla desde Monterrey, con una persona real del otro lado del teléfono.",
    panels: [
      {
        label: "Cobertura",
        title: "Aire, mar y tierra con un solo equipo",
        points: [
          {
            term: "Cuatro continentes",
            detail: "Rutas en Norteamérica, Europa y Asia.",
          },
          {
            term: "Frontera MX–US",
            detail: "Experiencia especial en logística transfronteriza.",
          },
        ],
      },
      {
        label: "Urgencias",
        title: "Para lo que no puede esperar",
        points: [
          {
            term: "On-Board Courier 24 h",
            detail: "Un mensajero dedicado viaja con tu envío crítico.",
          },
          {
            term: "Agencia aduanal",
            detail: "Despacho rápido, sin cargos inesperados ni demoras.",
          },
        ],
      },
    ],
    closing: {
      label: "Cotización",
      title: "Cuéntanos tu envío",
      lede: "Comparte ruta, tipo de carga y urgencia por WhatsApp o correo. Te respondemos en horas con una propuesta a la medida.",
    },
  },

  services: {
    eyebrow: "Lo que movemos",
    titleMark: "Seis formas",
    titleRest: "de mover tu carga, un solo equipo que responde",
    lede: "Desde un envío urgente que sale hoy hasta tu operación completa de comercio exterior: todo lo coordina el mismo equipo en Monterrey.",
    items: [
      {
        title: "Carga aérea",
        body: "Importación y exportación por aire, con cada paso coordinado de origen a destino.",
        tags: ["Importación", "Exportación"],
      },
      {
        title: "Carga marítima",
        body: "Embarques por mar desde y hacia Norteamérica, Europa y Asia, con seguimiento en cada etapa.",
        tags: ["Norteamérica", "Europa", "Asia"],
      },
      {
        title: "Transporte terrestre",
        body: "Carga por tierra en México y a través de la frontera, con experiencia especial en el cruce MX–US.",
        tags: ["Nacional", "Frontera MX–US"],
      },
      {
        title: "On-Board Courier",
        body: "Envíos críticos que no pueden esperar: un mensajero dedicado y entrega personal.",
        tags: ["Mensajero dedicado", "24 h"],
      },
      {
        title: "Agencia aduanal",
        body: "Documentación y cumplimiento completos. Despacho rápido, sin cargos inesperados ni demoras.",
        tags: ["Despacho", "Cumplimiento"],
      },
      {
        title: "Última milla",
        body: "Entrega final en cualquier parte de México, con rastreo en tiempo real y confirmación.",
        tags: ["Todo México", "Rastreo en vivo"],
      },
    ],
    feature: {
      title: "Consultoría logística",
      body: "Optimizamos tu cadena de suministro, reducimos costos y te ayudamos a navegar las regulaciones de comercio exterior, desde la fracción arancelaria hasta la ruta.",
      tags: ["Cadena de suministro", "Fracciones arancelarias", "Comercio exterior"],
    },
  },

  why: {
    title: "Sin call centers. Sin respuestas automáticas.",
    lede: "Lites Logistics es un freight forwarder de Monterrey, construido para importadores y exportadores independientes que exigen velocidad, transparencia y una persona real a quien llamar.",
    pillars: [
      {
        title: "Contacto directo",
        body: "Hablas con quien mueve tu carga, por WhatsApp o correo, y te responde en horas.",
      },
      {
        title: "Experiencia transfronteriza",
        body: "Conocimiento profundo del cruce MX–US y de la operación aduanal desde Monterrey.",
      },
      {
        title: "Propuesta a la medida",
        body: "Analizamos ruta, tipo de carga y urgencia antes de cotizar, para darte una opción competitiva.",
      },
      {
        title: "Rastreo en tiempo real",
        body: "Actualizaciones constantes y confirmación de entrega en cada etapa del envío.",
      },
    ],
  },

  contact: {
    title: "Movamos tu carga.",
    lede: "Cuéntanos sobre tu envío y te respondemos en pocas horas con una cotización personalizada. Sin tickets: contacto directo, siempre.",
    details: [
      { label: "Oficina", value: "Av. Eugenio Garza Sada 3820, int. 801, Monterrey, N.L." },
      { label: "WhatsApp", value: "+52 811 539 9992" },
      { label: "Correo", value: "d.licea@lites.com.mx" },
    ],
  },

  labels: { call: "Escríbenos por WhatsApp" },

  footerLocation: "Monterrey, Nuevo León.",
};

export default client;
