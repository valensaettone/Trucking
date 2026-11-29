import type { Client } from "../lib/client";

// Source: transportesdasa.com.mx (own fleet, 1 t to 53′ equipment, routes,
// Monterrey customs access, automotive and industrial specialty, air
// service, motto), Google Maps (address) and the Dos Puertas reply from
// Scarlett Infante, Directora Comercial / Operaciones. Own fleet: drivers
// are the second door.
const client: Client = {
  slug: "Transportes_DASA",
  locale: "es",
  lang: "es-MX",
  name: "DASA",
  legalName: "Transportes DASA",
  website: "https://www.transportesdasa.com.mx",

  logo: { width: 455, height: 145 },
  // Wide, heavy grotesque for a fleet that moves automotive and industrial
  // parts; their logo red.
  theme: { accent: "#ee302a", type: "industrial" },

  seo: {
    title: "Transportes DASA — Fletes directos desde Monterrey",
    description:
      "Transporte y logística en Monterrey con flota propia: fletes directos a todo México, de unidades de 1 tonelada a cajas de 53′, especialistas en carga automotriz e industrial.",
  },

  hero: {
    media: {
      kind: "map",
      places: {
        mty: { label: "Monterrey", lon: -100.3161, lat: 25.6866, base: true, side: "right" },
        cjs: { label: "Cd. Juárez", lon: -106.4245, lat: 31.6904, side: "right" },
        chi: { label: "Chihuahua", lon: -106.0691, lat: 28.632, side: "left" },
        trc: { label: "Torreón", lon: -103.4068, lat: 25.5428, side: "top" },
        dgo: { label: "Durango", lon: -104.6532, lat: 24.0277, side: "left" },
        slp: { label: "San Luis Potosí", lon: -100.9855, lat: 22.1565, side: "left" },
        qro: { label: "Querétaro", lon: -100.3899, lat: 20.5888, side: "right" },
      },
      routes: [
        ["mty", "cjs"],
        ["mty", "chi"],
        ["mty", "trc"],
        ["mty", "dgo"],
        ["mty", "slp"],
        ["mty", "qro"],
      ],
    },
    label: "Transportes DASA",
    eyebrow: "Monterrey, Nuevo León — México",
    title: "Fletes directos desde Monterrey a todo México",
    lede: "Flota propia, de unidades de 1 tonelada a cajas de 53′, especializada en carga automotriz e industrial.",
    panels: [
      {
        label: "Rutas",
        title: "Rutas constantes donde se mueve la industria",
        points: [
          {
            term: "Norte y Frontera",
            detail: "Cd. Juárez y Chihuahua, con equipo especializado.",
          },
          {
            term: "Bajío Industrial",
            detail: "Conexiones diarias a Querétaro y San Luis Potosí.",
          },
        ],
      },
      {
        label: "Equipo",
        title: "La unidad correcta para cada carga",
        points: [
          {
            term: "De 1 tonelada a 53′",
            detail: "Unidades ligeras y cajas de 48′ y 53′ en flota propia.",
          },
          {
            term: "Aduana de Monterrey",
            detail: "Acceso directo para tus importaciones y exportaciones.",
          },
        ],
      },
    ],
    closing: {
      label: "Cotiza",
      title: "Tu carga, directo y sin escalas",
      lede: "Cotiza tu flete o súmate a nuestra flota como operador.",
    },
  },

  services: {
    eyebrow: "Lo que movemos",
    titleMark: "Seis servicios",
    titleRest: "para que tu carga salga directo de Monterrey",
    lede: "Coordinamos fletes directos a nivel nacional con nuestra propia flota: sin transbordos, con la unidad adecuada para tu mercancía.",
    items: [
      {
        title: "Fletes directos nacionales",
        body: "Salidas directas desde Monterrey a cualquier punto de México, coordinadas por nuestro equipo.",
        tags: ["Todo México", "Salida directa"],
      },
      {
        title: "Norte y Frontera",
        body: "Rutas constantes hacia Cd. Juárez y Chihuahua, con equipo especializado.",
        tags: ["Cd. Juárez", "Chihuahua"],
      },
      {
        title: "Zona Lagunera",
        body: "Servicio directo hacia Torreón y Durango, optimizando tiempos de entrega para la manufactura.",
        tags: ["Torreón", "Durango"],
      },
      {
        title: "Bajío Industrial",
        body: "Conexiones diarias hacia Querétaro y San Luis Potosí, centros de la industria automotriz.",
        tags: ["Querétaro", "San Luis Potosí"],
      },
      {
        title: "Importación y exportación",
        body: "Con acceso en la aduana de Monterrey, tus mercancías llegan a su destino de forma precisa.",
        tags: ["Aduana de Monterrey", "Comercio exterior"],
      },
      {
        title: "Servicio aéreo",
        body: "Cuando el tiempo manda, coordinamos tu envío por aire.",
        tags: ["Urgente", "Aéreo"],
      },
    ],
    feature: {
      title: "Carga automotriz e industrial",
      body: "Nuestra especialidad: el manejo de componentes industriales y carga automotriz, con unidades desde 1 tonelada hasta cajas de 48′ y 53′.",
      tags: ["Automotriz", "Componentes industriales", "Caja 48′ y 53′"],
    },
  },

  join: {
    nav: "Operadores",
    cta: "Postúlate como operador",
    eyebrow: "Maneja con nosotros",
    title: "Tu próximo viaje sale de Monterrey",
    lede: "Buscamos operadores para nuestra flota propia, en rutas constantes hacia el norte, La Laguna y el Bajío.",
    perks: [
      {
        term: "Rutas constantes",
        detail: "Corredores fijos a la frontera, La Laguna y el Bajío: sabes a dónde vas.",
      },
      {
        term: "Flota propia",
        detail: "Unidades de la empresa, de 1 tonelada a cajas de 48′ y 53′.",
      },
      {
        term: "Base en Monterrey",
        detail: "Salidas directas desde Monterrey a todo México.",
      },
      {
        term: "Carga especializada",
        detail: "Componentes industriales y carga automotriz para la manufactura.",
      },
    ],
    requirements: ["Licencia federal vigente", "Experiencia en tractocamión", "Disponibilidad para viajar"],
    form: {
      title: "Postúlate en menos de un minuto",
      field: "Años de experiencia",
      submit: "Enviar postulación",
    },
  },

  why: {
    title: "Individualmente somos gota. Juntos, somos océanos.",
    lede: "Transportes DASA es una empresa de transporte y logística de Monterrey, Nuevo León, con flota propia y especialista en coordinar fletes directos a nivel nacional.",
    pillars: [
      {
        title: "Flota propia",
        body: "Unidades nuestras, de 1 tonelada a cajas de 53′: la capacidad no depende de terceros.",
      },
      {
        title: "Fletes directos",
        body: "Salidas directas desde Monterrey a cualquier punto de México.",
      },
      {
        title: "Especialistas automotrices",
        body: "Experiencia en componentes industriales y carga automotriz para la manufactura.",
      },
      {
        title: "Comercio exterior",
        body: "Acceso en la aduana de Monterrey para tus importaciones y exportaciones.",
      },
    ],
  },

  contact: {
    title: "Cotiza tu flete hoy.",
    lede: "Dinos origen, destino y tipo de carga. Te respondemos con la unidad adecuada y una tarifa.",
    details: [
      { label: "Oficina", value: "Senda de la Alegría 6039, Villa Las Fuentes, Monterrey" },
      { label: "Teléfono y WhatsApp", value: "81 3583 5069" },
      { label: "Correo", value: "info@transportesdasa.com.mx" },
    ],
  },

  labels: { quote: "Cotizar envío" },

  footerLocation: "Monterrey, Nuevo León.",
};

export default client;
