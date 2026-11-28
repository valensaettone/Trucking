import type { Client } from "../lib/client";

// Not a freight carrier: passenger transport from Querétaro and San Juan del
// Río to concerts and festivals. Source: transportesk.com.mx (slogan,
// listings with venues, "¿No está tu evento en cartelera?", office, phone)
// and Google Maps (4.5 stars, 744 reviews). Interface labels are reworded
// for bookings instead of freight quotes.
const client: Client = {
  slug: "transportes-k-f62b",
  locale: "es",
  lang: "es-MX",
  name: "Transportes K",
  legalName: "Transportes K",
  website: "https://transportesk.com.mx",

  logo: { width: 272, height: 34 },
  theme: { accent: "#e31d1a" },

  seo: {
    title: "Transportes K — La experiencia comienza a bordo",
    description:
      "Transporte a los conciertos y festivales más esperados, con salida desde Querétaro y San Juan del Río.",
  },

  hero: {
    media: {
      kind: "map",
      places: {
        qro: { label: "Querétaro", lon: -100.3899, lat: 20.5888, base: true, side: "top" },
        sjr: { label: "San Juan del Río", lon: -99.9962, lat: 20.3887, side: "right" },
        cdmx: { label: "CDMX", lon: -99.1332, lat: 19.4326, side: "right" },
        pue: { label: "Cholula", lon: -98.3033, lat: 19.0633, side: "bottom" },
      },
      routes: [
        ["qro", "cdmx"],
        ["sjr", "cdmx"],
        ["qro", "pue"],
      ],
      // Every stop is within ~250 km: zoom in so the labels breathe.
      minSpan: 3.2,
    },
    label: "Transportes K",
    eyebrow: "Querétaro y San Juan del Río — México",
    title: "La experiencia comienza a bordo",
    lede: "Transporte a los conciertos y festivales más esperados, con salida desde Querétaro y San Juan del Río.",
    coverage: {
      title: "Tus conciertos, sin manejar",
      points: [
        {
          term: "Ciudad de México",
          detail: "Estadio GNP Seguros, Palacio de los Deportes, Auditorio Nacional.",
        },
        {
          term: "Fuera de la capital",
          detail: "Festivales como Tecate Comuna, en Foro Cholula.",
        },
      ],
    },
    performance: {
      title: "Elige fecha y aparta tu lugar",
      points: [
        {
          term: "Cartelera por mes",
          detail: "Los eventos de todo el año, organizados por fecha.",
        },
        {
          term: "¿No está tu evento?",
          detail: "Solicítalo y haremos lo posible por tenerlo en cartelera.",
        },
      ],
    },
    closing: {
      title: "Aparta tu lugar",
      lede: "Escríbenos con tu evento y tu punto de salida, y te confirmamos lugares disponibles.",
    },
  },

  services: {
    titleMark: "Del boleto al asiento:",
    titleRest: "llegar al concierto ya es parte de la experiencia",
    lede: "Te llevamos a los eventos más esperados del año, sin manejar, sin buscar estacionamiento y con tu grupo.",
    items: [
      {
        title: "Conciertos en CDMX",
        body: "Estadio GNP Seguros, Palacio de los Deportes, Auditorio Nacional, Arena CDMX y más.",
        tags: ["Estadios", "Arenas", "Auditorios"],
      },
      {
        title: "Festivales",
        body: "Los festivales de la temporada, en la Ciudad de México y fuera de ella.",
        tags: ["Corona Capital", "Tecate Comuna"],
      },
      {
        title: "Salida desde Querétaro",
        body: "Abordas en Querétaro y llegas directo al recinto.",
        tags: ["Querétaro"],
      },
      {
        title: "Salida desde San Juan del Río",
        body: "Un segundo punto de salida, más cerca de ti.",
        tags: ["San Juan del Río"],
      },
      {
        title: "Tu evento, a solicitud",
        body: "¿No está tu concierto en cartelera? Escríbenos y haremos lo posible por agregarlo.",
        tags: ["A solicitud"],
      },
      {
        title: "Cartelera de todo el año",
        body: "Los eventos organizados por mes, para que planees con tiempo.",
        tags: ["Por mes", "Todo el año"],
      },
    ],
    feature: {
      title: "La experiencia comienza a bordo",
      body: "Llegas al evento sin manejar ni buscar estacionamiento, con tu grupo y con la emoción desde que sales de casa.",
      tags: ["Sin manejar", "Sin estacionamiento", "Con tu grupo"],
    },
  },

  why: {
    title: "Más de 700 reseñas nos respaldan",
    lede: "Transportes K lleva a la gente de Querétaro y San Juan del Río a los conciertos y festivales más esperados del país.",
    pillars: [
      {
        title: "4.5 ★ en Google",
        body: "Con más de 700 reseñas de pasajeros.",
      },
      {
        title: "Dos puntos de salida",
        body: "Querétaro y San Juan del Río.",
      },
      {
        title: "Cartelera completa",
        body: "Conciertos y festivales durante todo el año.",
      },
      {
        title: "Atención directa",
        body: "Oficina en Plaza Centro Sur, Querétaro, por teléfono y correo.",
      },
    ],
  },

  contact: {
    title: "Tu próximo concierto empieza aquí.",
    lede: "Dinos a qué evento quieres ir y desde dónde sales. Te confirmamos lugares y detalles del viaje.",
    details: [
      { label: "Oficina", value: "Plaza Centro Sur, local 20, 2.º piso, Querétaro" },
      { label: "Teléfono", value: "442 388 0859" },
      { label: "Correo", value: "contacto@transportesk.com.mx" },
    ],
  },

  labels: {
    quote: "Apartar mi lugar",
    call: "Llamar a la oficina",
    navServices: "Viajes",
    servicesEyebrow: "Lo que ofrecemos",
    railCoverage: "Destinos",
    eyebrowCoverage: "01 — Destinos",
    railPerformance: "Cartelera",
    eyebrowPerformance: "02 — Cartelera",
    railClosing: "Reserva",
    eyebrowClosing: "03 — Reserva",
    contactEyebrow: "Reserva",
  },

  footerLocation: "Querétaro, México.",
};

export default client;
