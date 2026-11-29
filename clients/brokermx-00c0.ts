import type { Client } from "../lib/client";

// Source: brokermx.com (trading company & logistics, 25+ years, door to door,
// customs, warehousing and fiscal deposit, distribution from the ports,
// border and airports it lists, phones) and the Dos Puertas reply.
const client: Client = {
  slug: "brokermx-00c0",
  locale: "es",
  lang: "es-MX",
  name: "BrokerMx",
  legalName: "Forwarder Internacional BrokerMx",
  website: "https://brokermx.com",

  logo: { width: 570, height: 198 },
  theme: { accent: "#0a86c2" },

  seo: {
    title: "BrokerMx — Logística y aduanas para importar a México",
    description:
      "Logística de importación de punta a punta: aduanas, depósito fiscal, inventario y distribución nacional con un solo socio estratégico y más de 25 años de experiencia.",
  },

  hero: {
    media: {
      kind: "map",
      places: {
        qro: { label: "Querétaro", lon: -100.3899, lat: 20.5888, base: true, side: "bottom" },
        lrd: { label: "Laredo", lon: -99.5075, lat: 27.5306, side: "right" },
        atm: { label: "Altamira", lon: -97.9381, lat: 22.3937, side: "right" },
        ver: { label: "Veracruz", lon: -96.1342, lat: 19.1738, side: "right" },
        zlo: { label: "Manzanillo", lon: -104.3188, lat: 19.0514, side: "left" },
      },
      routes: [
        ["zlo", "qro"],
        ["lrd", "qro"],
        ["atm", "qro"],
        ["ver", "qro"],
      ],
    },
    label: "BrokerMx",
    eyebrow: "Querétaro — México",
    title: "Traemos tu negocio a México",
    lede: "Logística de importación de punta a punta: aduanas, depósito fiscal, inventario y distribución nacional con un solo socio estratégico.",
    panels: [
      {
        label: "Cobertura",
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
        label: "Desempeño",
        title: "La complejidad de tu importación, resuelta",
        points: [
          {
            term: "Clasificación arancelaria",
            detail: "La fracción correcta y el cumplimiento desde el primer embarque.",
          },
          {
            term: "Padrón de importadores",
            detail: "Registro, despacho aduanal y cumplimiento regulatorio.",
          },
        ],
      },
    ],
    closing: {
      label: "Alianza",
      title: "Habla con un asesor",
      lede: "Agenda una consulta gratuita y te proponemos la logística completa de tu importación.",
    },
  },

  services: {
    eyebrow: "Lo que movemos",
    titleMark: "Un socio.",
    titleRest: "Logística completa, de origen a destino",
    lede: "Nos encargamos de cada paso de tu operación de importación a México, para cadenas de suministro industriales y e-commerce B2B.",
    items: [
      {
        title: "Logística internacional",
        body: "Transporte aéreo, marítimo y terrestre desde las principales rutas globales.",
        tags: ["Aéreo", "Marítimo", "Terrestre"],
      },
      {
        title: "Aduanas",
        body: "Clasificación arancelaria, despacho, padrón de importadores y cumplimiento regulatorio.",
        tags: ["Despacho", "Cumplimiento"],
      },
      {
        title: "Almacenaje y depósito fiscal",
        body: "Almacenamiento seguro, visibilidad de inventario y depósito fiscal en México.",
        tags: ["Depósito fiscal", "Inventario"],
      },
      {
        title: "Distribución",
        body: "Del puerto, la frontera o el aeropuerto hasta tu destino final, con distribución B2B y última milla.",
        tags: ["B2B", "Última milla"],
      },
      {
        title: "Trading company",
        body: "Operamos tu importación de punta a punta como tu comercializadora en México.",
        tags: ["Comercializadora", "Importación"],
      },
      {
        title: "Inventario en consignación",
        body: "Tu mercancía disponible en México, con control de inventario para tu cadena de suministro.",
        tags: ["Consignación", "Control de inventario"],
      },
    ],
    feature: {
      title: "Puerta a puerta, con más de 25 años de experiencia",
      body: "Conectamos los mercados globales con México con logística completa: un solo socio estratégico para aduanas, almacén y distribución nacional.",
      tags: ["25+ años", "Puerta a puerta", "Importación a México"],
    },
  },

  why: {
    title: "Conectamos los mercados globales con México",
    lede: "BrokerMx es una comercializadora y operador logístico con más de 25 años de experiencia en comercio exterior, aduanas y distribución.",
    pillars: [
      {
        title: "25+ años de experiencia",
        body: "Trayectoria en comercio exterior y operación aduanal en México.",
      },
      {
        title: "Puerta a puerta",
        body: "De la recolección en origen a la entrega en tu destino final.",
      },
      {
        title: "Aduanas y cumplimiento",
        body: "Procesos aduanales eficientes, legales y en regla para tu negocio.",
      },
      {
        title: "Almacén y distribución",
        body: "Depósito fiscal, inventario y distribución nacional en un mismo lugar.",
      },
    ],
  },

  contact: {
    title: "Tu importación empieza con una consulta.",
    lede: "Cuéntanos origen, destino y tipo de mercancía. Un asesor te propone la logística completa, sin costo.",
    details: [
      { label: "Querétaro y CDMX", value: "+52 442 104 4017" },
      { label: "EE. UU., Canadá y Monterrey", value: "+52 442 329 7291" },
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
