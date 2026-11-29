import type { Client } from "../lib/client";

// Source: mntrucking.mx (CTPAT FAST, 24 h, 20 years, maquiladora industry,
// satellite tracking and CCTV, fleet types, warehouse rental, moves,
// express service, insurance), Google Maps (address, phone) and the Dos
// Puertas reply from Marco A. Núñez asking for more information. Own
// fleet: drivers are the second door. They name no destinations beyond
// "nacional e internacional", so the hero is their vocabulary, not a map.
const client: Client = {
  slug: "MN_Trucking",
  locale: "es",
  lang: "es-MX",
  name: "MN Trucking",
  legalName: "MN Trucking",
  website: "https://www.mntrucking.mx",

  logo: { width: 215, height: 100 },
  // Their red; technical type for a company that sells certification and
  // watched units.
  theme: { accent: "#ff0613", type: "geist" },

  seo: {
    title: "MN Trucking — Almacenaje y transporte de carga en Tijuana",
    description:
      "Almacenaje y transporte de carga certificado CTPAT FAST en Tijuana: fletes nacionales e internacionales, renta de bodegas, mudanzas y servicio exprés, las 24 horas.",
  },

  hero: {
    media: {
      kind: "words",
      words: [
        "CTPAT FAST",
        "Almacenaje",
        "Fletes internacionales",
        "Industria maquiladora",
        "Rastreo satelital",
        "Caja seca",
        "24 horas",
        "Servicio exprés",
      ],
    },
    label: "MN Trucking",
    eyebrow: "Tijuana, Baja California — México",
    title: "Almacenaje y transporte de carga certificado CTPAT FAST",
    lede: "20 años moviendo y resguardando la mercancía de la industria maquiladora de Tijuana, las 24 horas del día.",
    panels: [
      {
        label: "Fletes",
        title: "Fletes nacionales e internacionales",
        points: [
          {
            term: "Traslado internacional",
            detail: "Permisos, licencias y certificación CTPAT FAST.",
          },
          {
            term: "Transporte nacional",
            detail: "Tráileres, rabones, panel y caja seca para cada carga.",
          },
        ],
      },
      {
        label: "Resguardo",
        title: "Tu mercancía, siempre vigilada",
        points: [
          {
            term: "Rastreo satelital y CCTV",
            detail: "Monitoreo de nuestras unidades hasta el destino final.",
          },
          {
            term: "Almacenes y bodegas",
            detail: "Renta por meses o años, bajo nuestro resguardo.",
          },
        ],
      },
    ],
    closing: {
      label: "Cotiza",
      title: "Deja de preocuparte por el traslado",
      lede: "Cotiza tu flete o tu espacio de almacén, o súmate a nuestra flotilla como operador.",
    },
  },

  services: {
    eyebrow: "Lo que hacemos",
    titleMark: "Seis servicios",
    titleRest: "para cuidar tu mercancía del andén a su destino",
    lede: "Transporte, almacenaje y logística con los permisos para mover tu carga dentro de México y hacia el extranjero.",
    items: [
      {
        title: "Transporte de carga nacional",
        body: "Fletes a larga escala con tráileres, tractocamiones, camiones rabones, panel y caja seca.",
        tags: ["Tráiler", "Rabón", "Caja seca"],
      },
      {
        title: "Fletes internacionales",
        body: "Permisos y licencias para el traslado internacional de tu mercancía, con certificación CTPAT FAST.",
        tags: ["CTPAT FAST", "Internacional"],
      },
      {
        title: "Almacenes y bodegas",
        body: "Renta de almacenes para mantener tu mercancía segura bajo nuestro resguardo, por meses o años.",
        tags: ["Por meses", "Por años"],
      },
      {
        title: "Mudanzas",
        body: "Mudanzas a cualquier parte del mundo, con recolección y entrega según tus horarios.",
        tags: ["Nacionales", "Internacionales"],
      },
      {
        title: "Servicio exprés",
        body: "Para la carga que no puede esperar: transporte seguro, puntual y expedito.",
        tags: ["Urgente", "24 horas"],
      },
      {
        title: "Asesoría logística",
        body: "Atención personalizada para darte el servicio adecuado en el menor tiempo posible.",
        tags: ["Personalizada", "Distribución"],
      },
    ],
    feature: {
      title: "Seguridad certificada CTPAT FAST",
      body: "Certificación CTPAT FAST, rastreo satelital y circuito cerrado de TV en nuestras unidades, con la aseguranza adecuada para cualquier maniobra. Tu mercancía llega en perfectas condiciones.",
      tags: ["CTPAT FAST", "Rastreo satelital", "CCTV", "Aseguranza"],
    },
  },

  join: {
    nav: "Operadores",
    cta: "Postúlate como operador",
    eyebrow: "Maneja con nosotros",
    title: "Maneja con una flotilla que cuida su equipo",
    lede: "Buscamos operadores para nuestros fletes nacionales e internacionales desde Tijuana.",
    perks: [
      {
        term: "Unidades monitoreadas",
        detail: "Rastreo satelital y circuito cerrado de TV en cada unidad.",
      },
      {
        term: "Permisos en regla",
        detail: "Permisos nacionales e internacionales y certificación CTPAT FAST.",
      },
      {
        term: "Equipo variado",
        detail: "Tractocamiones, tráileres, rabones y panel.",
      },
      {
        term: "20 años en Tijuana",
        detail: "Trabajo constante con la industria maquiladora de la región.",
      },
    ],
    requirements: ["Licencia federal vigente", "Experiencia en tractocamión", "Tarjeta FAST (deseable)"],
    form: {
      title: "Postúlate en menos de un minuto",
      field: "Años de experiencia",
      submit: "Enviar postulación",
    },
  },

  why: {
    title: "En fletes internacionales, transporte y almacén, nadie como MN Trucking",
    lede: "Llevamos 20 años en el almacenaje y transporte de carga en Tijuana, ayudando a la industria maquiladora de la región.",
    pillars: [
      {
        title: "Certificación CTPAT FAST",
        body: "Los permisos y la certificación para trasladar tu mercancía hasta su destino final con total seguridad.",
      },
      {
        title: "24 horas",
        body: "Cuenta con nosotros a cualquier hora del día.",
      },
      {
        title: "Atención personalizada",
        body: "Asesoría logística enfocada en resolver tus necesidades en el menor tiempo.",
      },
      {
        title: "Aseguranza",
        body: "La cobertura adecuada para cualquier tipo de maniobra.",
      },
    ],
  },

  contact: {
    title: "Llámanos y cotiza tu flete.",
    lede: "Cuéntanos qué necesitas mover o resguardar. Recolectamos y entregamos como mejor se adecue a tus horarios.",
    details: [
      { label: "Oficina", value: "Av. Murúa Martínez 1000, int. E, Campestre Murúa, Tijuana" },
      { label: "Teléfono", value: "664 624 7191" },
      { label: "Horario", value: "24 horas" },
    ],
  },

  labels: { quote: "Cotizar flete" },

  footerLocation: "Tijuana, Baja California.",
};

export default client;
