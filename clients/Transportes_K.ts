import type { Client } from "../lib/client";

// Not a freight carrier: in their own words (Dos Puertas reply) "somos una
// agencia de turismo, no tenemos flotilla ni contratamos choferes". Trips
// to concerts and festivals from Querétaro and San Juan del Río. Source:
// transportesk.com.mx (slogan, current listings with venues, "¿No está tu
// evento en cartelera?", office, phone) and Google Maps (4.5 stars, 744
// reviews). No second door; booking wording instead of freight quotes.
const client: Client = {
  slug: "Transportes_K",
  locale: "es",
  lang: "es-MX",
  name: "Transportes K",
  legalName: "Transportes K",
  website: "https://transportesk.com.mx",

  // White logo: build:brand made the dark version for the header.
  logo: { width: 272, height: 34 },
  // Their site red, and concert-poster type for a business that sells
  // nights out.
  theme: { accent: "#e31d1a", type: "poster" },

  seo: {
    title: "Transportes K — La experiencia comienza a bordo",
    description:
      "Viajes a los conciertos y festivales más esperados, con salida desde Querétaro y San Juan del Río.",
  },

  hero: {
    // Their own billboard: the venues and festivals on this season's listings.
    media: {
      kind: "words",
      words: [
        "Palacio de los Deportes",
        "Corona Capital",
        "Auditorio Nacional",
        "Arena CDMX",
        "Tecate Comuna",
        "Foro Cholula",
        "Pepsi Center WTC",
        "Estadio Fray Nano",
      ],
    },
    label: "Transportes K",
    eyebrow: "Querétaro y San Juan del Río — México",
    title: "La experiencia comienza a bordo",
    lede: "Viajes a los conciertos y festivales más esperados, con salida desde Querétaro y San Juan del Río.",
    panels: [
      {
        label: "Destinos",
        title: "Tus conciertos, sin manejar",
        points: [
          {
            term: "Ciudad de México",
            detail: "Palacio de los Deportes, Auditorio Nacional, Arena CDMX y más.",
          },
          {
            term: "Fuera de la capital",
            detail: "Festivales como Tecate Comuna, en Foro Cholula.",
          },
        ],
      },
      {
        label: "Cartelera",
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
    ],
    closing: {
      label: "Reserva",
      title: "Aparta tu lugar",
      lede: "Escríbenos con tu evento y tu punto de salida, y te confirmamos lugares disponibles.",
    },
  },

  services: {
    eyebrow: "Lo que ofrecemos",
    titleMark: "Del boleto al asiento:",
    titleRest: "llegar al concierto ya es parte de la experiencia",
    lede: "Te llevamos a los eventos más esperados del año, sin manejar, sin buscar estacionamiento y con tu grupo.",
    items: [
      {
        title: "Conciertos en CDMX",
        body: "Palacio de los Deportes, Auditorio Nacional, Arena CDMX, Pepsi Center WTC y más.",
        tags: ["Arenas", "Auditorios", "Estadios"],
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
    lede: "Transportes K es una agencia de turismo de Querétaro que lleva a su gente a los conciertos y festivales más esperados del país.",
    pillars: [
      {
        title: "4.5 ★ en Google",
        body: "Con más de 700 reseñas de viajeros.",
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
    contactEyebrow: "Reserva",
  },

  footerLocation: "Querétaro, México.",
};

export default client;
