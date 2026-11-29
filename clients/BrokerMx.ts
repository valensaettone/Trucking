import type { Client } from "../lib/client";

// Source: brokermx.com (customs and foreign trade, tariff classification,
// clearance, importers registry, compliance, end-to-end logistics to
// Mexico, phones; earlier research of the same site: 25+ years, door to
// door, fiscal deposit, the ports, border and airports it lists), Google
// Maps (Querétaro office) and the Dos Puertas reply. A forwarder and
// customs agency: no second door.
const client: Client = {
  slug: "BrokerMx",
  locale: "es",
  lang: "es-MX",
  name: "BrokerMx",
  legalName: "Forwarder Internacional BrokerMx",
  website: "https://brokermx.com",

  logo: { width: 570, height: 198 },
  // Customs and foreign-trade advice reads as a consultancy: editorial serif.
  theme: { accent: "#0a86c2", type: "editorial" },

  seo: {
    title: "BrokerMx — Aduanas y logística para importar a México",
    description:
      "Aduanas y comercio exterior con logística de punta a punta: clasificación arancelaria, despacho, depósito fiscal y distribución nacional con un solo socio en Querétaro.",
  },

  hero: {
    media: {
      kind: "map",
      places: {
        qro: { label: "Querétaro", lon: -100.3899, lat: 20.5888, base: true, side: "bottom" },
        lrd: { label: "Laredo", lon: -99.5075, lat: 27.5306, side: "right" },
        atm: { label: "Altamira", lon: -97.9381, lat: 22.3937, side: "right" },
        ver: { label: "Veracruz", lon: -96.1342, lat: 19.1738, side: "bottom" },
        zlo: { label: "Manzanillo", lon: -104.3188, lat: 19.0514, side: "bottom" },
      },
      routes: [
        ["zlo", "qro"],
        ["lrd", "qro"],
        ["atm", "qro"],
        ["ver", "qro"],
      ],
    },
    label: "BrokerMx",
    eyebrow: "Querétaro, Querétaro — México",
    title: "Nos encargamos de la complejidad de tu importación",
    lede: "Procesos aduanales eficientes, legales y en regla, con la logística completa para conectar los mercados globales con México.",
    panels: [
      {
        label: "Puertos",
        title: "Del puerto a tu destino",
        points: [
          {
            term: "Puertos y frontera",
            detail: "Manzanillo, Veracruz, Altamira y el cruce de Laredo.",
          },
          {
            term: "Aeropuertos",
            detail: "Ciudad de México, Toluca, Querétaro y Monterrey.",
          },
        ],
      },
      {
        label: "Aduanas",
        title: "Cada trámite, en regla",
        points: [
          {
            term: "Clasificación arancelaria",
            detail: "La fracción correcta desde el primer embarque.",
          },
          {
            term: "Padrón de importadores",
            detail: "Registro, despacho aduanal y cumplimiento.",
          },
        ],
      },
    ],
    closing: {
      label: "Consulta",
      title: "Habla con un asesor",
      lede: "Agenda una consulta gratuita y te proponemos la logística completa de tu importación.",
    },
  },

  services: {
    eyebrow: "Nuestros servicios",
    titleMark: "Un socio.",
    titleRest: "Aduanas y logística completa, de origen a destino",
    lede: "Nos encargamos de cada paso de tu importación a México: el trámite aduanal, el almacén y la entrega final.",
    items: [
      {
        title: "Despacho aduanal",
        body: "Clasificación arancelaria, despacho y cumplimiento regulatorio para cada operación.",
        tags: ["Clasificación arancelaria", "Despacho"],
      },
      {
        title: "Padrón de importadores",
        body: "Te ayudamos con el registro y el cumplimiento para importar en regla.",
        tags: ["Registro", "Cumplimiento"],
      },
      {
        title: "Logística internacional",
        body: "Transporte aéreo, marítimo y terrestre desde las principales rutas globales.",
        tags: ["Aéreo", "Marítimo", "Terrestre"],
      },
      {
        title: "Almacenaje y depósito fiscal",
        body: "Almacenamiento seguro, visibilidad de inventario y depósito fiscal en México.",
        tags: ["Depósito fiscal", "Inventario"],
      },
      {
        title: "Distribución nacional",
        body: "Del puerto, la frontera o el aeropuerto hasta tu destino final.",
        tags: ["Todo México", "Entrega final"],
      },
    ],
    feature: {
      title: "Puerta a puerta, con más de 25 años de experiencia",
      body: "Conectamos los mercados globales con México con logística completa: un solo socio para aduanas, almacén y distribución nacional.",
      tags: ["Más de 25 años", "Puerta a puerta", "Importación a México"],
    },
  },

  why: {
    title: "Conectamos los mercados globales con México",
    lede: "BrokerMx es un forwarder y agencia de comercio exterior con más de 25 años de experiencia en aduanas, almacenaje y distribución.",
    pillars: [
      {
        title: "Más de 25 años",
        body: "Trayectoria en comercio exterior y operación aduanal en México.",
      },
      {
        title: "Puerta a puerta",
        body: "De la recolección en origen a la entrega en tu destino final.",
      },
      {
        title: "Cumplimiento",
        body: "Procesos aduanales eficientes, legales y en regla para tu negocio.",
      },
      {
        title: "Un solo socio",
        body: "Aduanas, almacén y distribución nacional coordinados por el mismo equipo.",
      },
    ],
  },

  contact: {
    title: "Tu importación empieza con una consulta.",
    lede: "Cuéntanos origen, destino y tipo de mercancía. Un asesor te propone la logística completa, sin costo.",
    details: [
      { label: "Oficina", value: "Blvd. Bernardo Quintana 300, Centro Sur, Querétaro" },
      { label: "Querétaro y CDMX", value: "+52 442 104 4017" },
      { label: "Correo", value: "contact@brokermx.com" },
    ],
  },

  labels: {
    quote: "Consulta gratuita",
    call: "Hablar con un asesor",
  },

  footerLocation: "Querétaro, México.",
};

export default client;
