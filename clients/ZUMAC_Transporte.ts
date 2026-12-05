import type { Client } from "../lib/client";

// Passenger transport in Querétaro, part of Grupo ZUMAC (Cancún). Three
// services: staff transport for companies, tourism and executive. Source:
// transporte.gpozumac.com (home: ISO 39001:2012, 12 años, values; Turismo,
// Personal and Ejecutivo pages with their advantages; the fleet carousel
// with capacity and service per unit; Seguridad: units and drivers; Contacto:
// mission) and Google Maps (address, phone, 8:00–20:00 every day). Their
// Dos Puertas reply only asked "¿Qué vendes?". Second door: drivers, since
// they run their own fleet and publish how they recruit them.
const client: Client = {
  slug: "ZUMAC_Transporte",
  locale: "es",
  lang: "es-MX",
  name: "ZUMAC",
  legalName: "ZUMAC Transporte, una empresa de Grupo ZUMAC.",
  website: "https://www.transporte.gpozumac.com",

  // Navy wordmark with a red "A": the navy carries the page, the red stays in the logo.
  logo: { width: 700, height: 223 },
  theme: { accent: "#102a5a", type: "geist" },

  seo: {
    title: "ZUMAC Transporte — Transporte de personal, turismo y ejecutivo en Querétaro",
    description:
      "Transporte de personal, turístico y ejecutivo desde Querétaro, con unidades de 3 a 41 pasajeros, rastreo GPS 24/7 y certificación ISO 39001.",
  },

  hero: {
    media: {
      kind: "words",
      words: [
        "Transporte de personal",
        "Turismo",
        "Ejecutivo",
        "Rastreo 24/7",
        "ISO 39001",
        "Hasta 41 pasajeros",
        "Querétaro",
      ],
    },
    label: "ZUMAC Transporte",
    eyebrow: "Santiago de Querétaro, Querétaro — México",
    title: "Nuestro compromiso es viajar seguro",
    lede: "Transporte de personal, turístico y ejecutivo, con unidades de 3 a 41 pasajeros y 12 años de experiencia.",
    panels: [
      {
        label: "Servicios",
        title: "Tu personal, tus viajes, tus ejecutivos",
        points: [
          {
            term: "Transporte de personal",
            detail: "Con póliza de responsabilidad civil independiente al seguro de cada unidad.",
          },
          {
            term: "Turismo y ejecutivo",
            detail: "Rutas flexibles para grupos y sedanes o SUV con atención personalizada.",
          },
        ],
      },
      {
        label: "Seguridad",
        title: "Cada unidad, vigilada",
        points: [
          {
            term: "Rastreo GPS 24/7",
            detail: "Control de velocidad y respuesta inmediata ante cualquier imprevisto.",
          },
          {
            term: "Conductores evaluados",
            detail: "Estudios psicométricos, antidoping y examen de manejo teórico y práctico.",
          },
        ],
      },
    ],
    closing: {
      label: "Cotización",
      title: "Cuéntanos cuántos viajan",
      lede: "Dinos el servicio, el número de pasajeros y la fecha, y te enviamos la cotización.",
    },
  },

  services: {
    eyebrow: "Servicios",
    titleMark: "Tres servicios,",
    titleRest: "una misma forma de viajar: segura",
    lede: "Unidades recientes, revisadas en nuestro propio taller, y conductores con un proceso de selección exigente.",
    items: [
      {
        title: "Transporte de personal",
        body: "Traslado de colaboradores con póliza de responsabilidad civil independiente al seguro de cobertura amplia de cada unidad.",
        tags: ["Urvan", "Hiace", "Crafter", "Sprinter", "Camión"],
      },
      {
        title: "Transporte turístico",
        body: "Máximo confort en todas las unidades y flexibilidad en las rutas de tu grupo.",
        tags: ["Hasta 41 pasajeros", "Rutas flexibles"],
      },
      {
        title: "Transporte ejecutivo",
        body: "Atención personalizada y calidad premium, en sedanes ejecutivos y SUV.",
        tags: ["Vento", "Expedition"],
      },
      {
        title: "Rastreo GPS 24/7",
        body: "Todas las unidades se monitorean día y noche, con control de velocidad.",
        tags: ["GPS", "Control de velocidad"],
      },
      {
        title: "Taller propio",
        body: "Programas de mantenimiento preventivo y correctivo para toda la flota.",
        tags: ["Preventivo", "Correctivo"],
      },
      {
        title: "Seguro y protección al pasajero",
        body: "Seguro de cobertura amplia en todas las unidades, con extintor y botiquín renovados antes de caducar.",
        tags: ["Cobertura amplia", "Extintor", "Botiquín"],
      },
    ],
    feature: {
      title: "Certificación ISO 39001:2012",
      body: "La norma de gestión de seguridad vial: la que ordena cómo cuidamos cada traslado, de la unidad al conductor.",
      tags: ["Seguridad vial", "ISO 39001"],
    },
  },

  join: {
    nav: "Conductores",
    cta: "Postúlate como conductor",
    eyebrow: "Únete a ZUMAC",
    title: "Buscamos conductores que viajen seguro",
    lede: "Nuestro proceso de selección es exigente porque cada conductor lleva a nuestros pasajeros. Si cumples el perfil, déjanos tus datos.",
    perks: [
      { term: "Unidades recientes", detail: "Revisadas en nuestro taller propio, con mantenimiento preventivo." },
      { term: "Respaldo 24/7", detail: "Rastreo GPS y respuesta inmediata ante imprevistos o accidentes." },
      { term: "Seguro en cada unidad", detail: "Cobertura amplia y protección al pasajero." },
      { term: "Tres servicios", detail: "Personal, turismo y ejecutivo." },
    ],
    requirements: [
      "Estudios psicométricos",
      "Antidoping",
      "Manejo teórico y práctico",
      "Mecánica básica",
      "Entrevista presencial",
    ],
    form: { title: "Postúlate como conductor", field: "Años de experiencia", submit: "Enviar postulación" },
  },

  why: {
    title: "12 años viajando seguro",
    lede: "Brindamos un servicio de calidad en el autotransporte terrestre, con soluciones profesionales y personalizadas para cada cliente.",
    pillars: [
      { title: "Respeto", body: "Apego a las políticas internas y externas." },
      { title: "Honestidad", body: "Transparencia en el servicio." },
      { title: "Responsabilidad", body: "Buena organización en la ejecución." },
      { title: "Compromiso", body: "Seguimiento y formalidad con nuestros clientes." },
    ],
  },

  contact: {
    title: "Cotiza tu traslado",
    lede: "Escríbenos o llámanos con el servicio, el número de pasajeros y la fecha.",
    details: [
      { label: "Oficina", value: "Av. Plan de San Luis 17, El Romerillal, Querétaro" },
      { label: "Teléfono y WhatsApp", value: "442 592 0681" },
      { label: "Horario", value: "Todos los días, de 8:00 a 20:00" },
    ],
  },

  labels: {
    quote: "Cotizar traslado",
    call: "Llamar",
  },

  footerLocation: "Santiago de Querétaro, Querétaro.",
};

export default client;
