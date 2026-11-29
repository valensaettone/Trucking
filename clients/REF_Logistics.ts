import type { Client } from "../lib/client";

// Source: ref-logistics.com (Reliable Efficient Freight, connects companies
// with carriers, four services, focus), Google Maps (address, phone) and
// the Dos Puertas reply from Fabricio González: "somos una empresa de
// logística, pero no somos asset based". No trucks: no second door. They
// name no cities, so the hero is their own vocabulary, not a map.
const client: Client = {
  slug: "REF_Logistics",
  locale: "es",
  lang: "es-MX",
  name: "REF",
  legalName: "REF Logistics S.A. de C.V.",
  website: "https://www.ref-logistics.com",

  // Badge logo on its own green/petrol plate: keep it in colour on the hero.
  logo: { width: 621, height: 234, onDark: "original" },
  // A broker sells judgement and control, not trucks: a warm editorial serif.
  theme: { accent: "#77b997", type: "editorial" },

  seo: {
    title: "REF Logistics — Reliable Efficient Freight",
    description:
      "Conectamos a tu empresa con transportistas confiables: transporte terrestre nacional y cruce internacional, marítimo, coordinación operativa y gestión de proveedores desde Monterrey.",
  },

  hero: {
    media: {
      kind: "words",
      words: [
        "Terrestre nacional",
        "Cruce internacional",
        "Marítimo",
        "Coordinación operativa",
        "Gestión de proveedores",
        "Eficiencia",
        "Control",
        "Seguridad",
      ],
    },
    label: "REF Logistics",
    eyebrow: "Monterrey, Nuevo León — México",
    title: "El transportista correcto para cada carga",
    lede: "REF, Reliable Efficient Freight, conecta a tu empresa con transportistas confiables para mover tu mercancía de forma segura, eficiente y rentable.",
    panels: [
      {
        label: "Servicios",
        title: "Por tierra y por mar, dentro y fuera de México",
        points: [
          {
            term: "Terrestre nacional",
            detail: "Tu carga por todo el país con transportistas confiables.",
          },
          {
            term: "Cruce internacional",
            detail: "Coordinación del cruce fronterizo de principio a fin.",
          },
        ],
      },
      {
        label: "Control",
        title: "Control en cada carga",
        points: [
          {
            term: "Coordinación operativa",
            detail: "Seguimiento de cada carga, de la asignación a la entrega.",
          },
          {
            term: "Gestión de proveedores",
            detail: "Una red de transportistas confiables para tu operación.",
          },
        ],
      },
    ],
    closing: {
      label: "Cotiza",
      title: "Optimiza tu flete hoy",
      lede: "Cuéntanos tu operación y te proponemos el transportista, la ruta y el costo.",
    },
  },

  services: {
    eyebrow: "Nuestros servicios",
    titleMark: "Cuatro servicios",
    titleRest: "y un objetivo: tu carga, a tiempo y al mejor costo",
    lede: "No vendemos camiones: diseñamos la operación. Elegimos al transportista adecuado y controlamos cada carga hasta su destino.",
    items: [
      {
        title: "Transporte terrestre nacional y cruce internacional",
        body: "Carga por todo México y coordinación del cruce fronterizo con transportistas confiables.",
        tags: ["Nacional", "Cruce internacional"],
      },
      {
        title: "Transporte marítimo",
        body: "Coordinamos tus embarques por mar y su conexión con el transporte terrestre.",
        tags: ["Marítimo", "Intermodal"],
      },
      {
        title: "Gestión de proveedores",
        body: "Una red de transportistas confiables, elegidos por la seguridad y el costo de tu operación.",
        tags: ["Red de transportistas", "Costo optimizado"],
      },
    ],
    feature: {
      title: "Coordinación operativa",
      body: "Seguimiento de cada carga, de la asignación a la entrega, para que tengas control y respuesta en cada embarque.",
      tags: ["Seguimiento", "Control operativo"],
    },
  },

  why: {
    title: "Eficiencia, control, disponibilidad y seguridad",
    lede: "Nos enfocamos en optimizar costos logísticos, mejorar tiempos de entrega y garantizar control operativo en cada carga.",
    pillars: [
      {
        title: "Eficiencia",
        body: "Optimizamos costos logísticos y tiempos de entrega en cada carga.",
      },
      {
        title: "Control",
        body: "Visibilidad operativa de principio a fin, sin perder de vista tu mercancía.",
      },
      {
        title: "Disponibilidad",
        body: "Capacidad y respuesta cuando tu carga lo necesita.",
      },
      {
        title: "Seguridad",
        body: "Transportistas confiables para el traslado de tu mercancía.",
      },
    ],
  },

  contact: {
    title: "Cotiza hoy mismo.",
    lede: "Dinos qué necesitas mover, desde dónde y hacia dónde. Te proponemos la mejor opción en tiempo y costo.",
    details: [
      { label: "Oficina", value: "Av. Alfonso Reyes 316, Contry San Juanito, Monterrey" },
      { label: "Teléfonos", value: "81 1080 0122 y 81 2357 1571" },
      { label: "Correo", value: "admin@reflogistics.com.mx" },
    ],
  },

  labels: { quote: "Cotiza ahora" },

  footerLocation: "Monterrey, Nuevo León.",
};

export default client;
