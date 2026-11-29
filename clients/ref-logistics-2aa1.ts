import type { Client } from "../lib/client";

// Source: ref-logistics.com (Reliable Efficient Freight, connects companies
// with carriers, four services, mission, focus, address and phones) and the
// Dos Puertas reply: "somos una empresa de logística, pero no somos asset
// based" — so no drivers section.
const client: Client = {
  slug: "ref-logistics-2aa1",
  locale: "es",
  lang: "es-MX",
  name: "REF",
  legalName: "REF Logistics S.A. de C.V.",
  website: "https://www.ref-logistics.com",

  // Badge logo on its own green/petrol plate: keep it in colour on the hero.
  logo: { width: 621, height: 234, onDark: "original" },
  theme: { accent: "#77b997" },

  seo: {
    title: "REF Logistics — Reliable Efficient Freight",
    description:
      "Conectamos a tu empresa con transportistas confiables: transporte terrestre nacional y cruce internacional, marítimo, coordinación operativa y gestión de proveedores desde Monterrey.",
  },

  hero: {
    media: {
      kind: "map",
      places: {
        mty: { label: "Monterrey", lon: -100.3161, lat: 25.6866, base: true, side: "right" },
        lrd: { label: "Cruce Laredo", lon: -99.5075, lat: 27.5306, side: "right" },
        atm: { label: "Puerto · Golfo", lon: -97.9381, lat: 22.3937, side: "right" },
        cdmx: { label: "Centro del país", lon: -99.1332, lat: 19.4326, side: "left" },
      },
      routes: [
        ["mty", "lrd"],
        ["mty", "atm"],
        ["mty", "cdmx"],
      ],
    },
    label: "REF Logistics",
    eyebrow: "Monterrey, Nuevo León — México",
    title: "El transportista correcto para cada carga",
    lede: "REF — Reliable Efficient Freight — conecta a tu empresa con transportistas confiables para mover tu mercancía de forma segura, eficiente y rentable.",
    panels: [
      {
        label: "Cobertura",
        title: "Por tierra y por mar, dentro y fuera de México",
        points: [
          {
            term: "Terrestre nacional",
            detail: "Tu carga por todo el país con transportistas calificados.",
          },
          {
            term: "Cruce internacional",
            detail: "Coordinación del cruce fronterizo de principio a fin.",
          },
        ],
      },
      {
        label: "Desempeño",
        title: "Control en cada embarque",
        points: [
          {
            term: "Coordinación operativa",
            detail: "Seguimiento de cada carga, incluso en situaciones de urgencia.",
          },
          {
            term: "Gestión de proveedores",
            detail: "Una red de transportistas confiables para tu operación.",
          },
        ],
      },
    ],
    closing: {
      label: "Alianza",
      title: "Optimiza tu flete hoy",
      lede: "Cuéntanos tu operación y te proponemos la ruta, el transportista y el costo.",
    },
  },

  services: {
    eyebrow: "Lo que movemos",
    titleMark: "Cuatro servicios",
    titleRest: "y un objetivo: tu carga, a tiempo y al mejor costo",
    lede: "No vendemos camiones: diseñamos la operación. Elegimos al transportista adecuado y controlamos cada carga hasta su destino.",
    items: [
      {
        title: "Transporte terrestre nacional y cruce internacional",
        body: "Carga por todo México y coordinación del cruce fronterizo con transportistas calificados.",
        tags: ["Nacional", "Cruce internacional"],
      },
      {
        title: "Transporte marítimo",
        body: "Coordinamos tus embarques por mar y su conexión con el transporte terrestre.",
        tags: ["Marítimo", "Intermodal"],
      },
      {
        title: "Gestión de proveedores",
        body: "Una red de transportistas confiables, seleccionados para la seguridad y el costo de tu operación.",
        tags: ["Red de transportistas", "Costo optimizado"],
      },
    ],
    feature: {
      title: "Coordinación operativa",
      body: "Seguimiento de cada carga, de la asignación a la entrega, para que tengas control y respuesta incluso cuando la carga es urgente.",
      tags: ["Seguimiento", "Urgencias", "Control operativo"],
    },
  },

  why: {
    title: "Eficiencia, control, disponibilidad y seguridad",
    lede: "Nuestra misión es conectar a cada cliente con transportistas calificados para el traslado seguro de su mercancía, optimizando sus costos sin sacrificar la calidad, incluso en situaciones de urgencia.",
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
        body: "Capacidad y respuesta cuando la carga no puede esperar.",
      },
      {
        title: "Seguridad",
        body: "Transportistas confiables y calificados para el traslado de tu mercancía.",
      },
    ],
  },

  contact: {
    title: "Cotiza hoy mismo.",
    lede: "Dinos qué necesitas mover, desde dónde y hacia dónde. Te proponemos la mejor opción en tiempo y costo.",
    details: [
      { label: "Oficina", value: "Av. Alfonso Reyes 316, Contry San Juanito, Monterrey" },
      { label: "Teléfonos", value: "81 1080 0122 · 81 2357 1571" },
      { label: "Correo", value: "admin@reflogistics.com.mx" },
    ],
  },

  labels: { quote: "Cotiza ahora" },

  footerLocation: "Monterrey, Nuevo León.",
};

export default client;
