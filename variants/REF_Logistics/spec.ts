import client from "@/clients/REF_Logistics";
import type { HeroWords } from "@/lib/client";

import { FONT, fromClient } from "../shared/from-client";
import type { Spec } from "../shared/spec";

/*
 * REF Logistics: a Monterrey broker, not asset based, that sells judgement
 * and control. Their sage green on petrol, Schibsted Grotesk (an editorial
 * grotesk) for a company that designs the operation. They name no cities,
 * so the Panorama plate is their own vocabulary and the Cotizador quotes
 * services, not lanes. All facts from clients/REF_Logistics.ts.
 */

const PHONE = "tel:+528110800122";

const SERVICIOS = [
  "Transporte terrestre nacional y cruce internacional",
  "Transporte marítimo",
  "Gestión de proveedores",
  "Coordinación operativa",
];

const spec: Spec = {
  ...fromClient(client, [
    { label: "Oficina", value: "Av. Alfonso Reyes 316, Contry San Juanito, Monterrey" },
    { label: "Teléfonos", value: "81 1080 0122 y 81 2357 1571", href: PHONE },
    { label: "Correo", value: "admin@reflogistics.com.mx", href: "mailto:admin@reflogistics.com.mx" },
  ]),
  font: { display: FONT.schibsted, body: FONT.schibsted, weight: 700, tracking: "-0.035em" },

  palettes: {
    panorama: {
      bg: "#ffffff",
      surface: "#edf4f0",
      ink: "#10231e",
      muted: "#4d5f59",
      line: "#d7e3dd",
      accent: "#77b997",
      onAccent: "#10231e",
      accentText: "#2c7656",
    },
    cotizador: {
      bg: "#0f2a27",
      surface: "#14352f",
      ink: "#eef6f2",
      muted: "rgba(238, 246, 242, 0.7)",
      line: "rgba(238, 246, 242, 0.15)",
      accent: "#77b997",
      onAccent: "#0f2a27",
      accentText: "#94d3b1",
    },
    recorrido: {
      bg: "#151922",
      surface: "#1c212d",
      ink: "#eef2f4",
      muted: "rgba(238, 242, 244, 0.7)",
      line: "rgba(238, 242, 244, 0.15)",
      accent: "#77b997",
      onAccent: "#151922",
      accentText: "#94d3b1",
    },
  },

  cta: "Cotiza ahora",
  call: { label: "Teléfono", value: "81 1080 0122", href: PHONE },

  hero: {
    place: "Monterrey, Nuevo León",
    title: client.hero.title,
    lede: client.hero.lede,
    facts: [
      { term: "Red de transportistas", detail: "Elegidos por seguridad y costo." },
      { term: "Nacional e internacional", detail: "Terrestre, cruce y marítimo." },
      { term: "Control operativo", detail: "De la asignación a la entrega." },
    ],
  },
  centerpiece: {
    kind: "index",
    items: (client.hero.media as HeroWords).words,
    caption: "Reliable Efficient Freight: lo que hacemos y cómo lo hacemos.",
  },

  quote: {
    title: "Cuéntanos tu operación",
    fields: [
      { id: "servicio", label: "Servicio", kind: "chips", options: SERVICIOS },
      { id: "origen", label: "Origen", kind: "text", placeholder: "Ciudad" },
      { id: "destino", label: "Destino", kind: "text", placeholder: "Ciudad o país" },
      { id: "frecuencia", label: "Frecuencia", kind: "chips", options: ["Una carga", "Operación recurrente"] },
    ],
    summary: "{servicio}: de {origen} a {destino}, {frecuencia}",
  },

  journey: {
    title: "Así diseñamos tu operación",
    lede: "No vendemos camiones: elegimos al transportista adecuado y controlamos cada carga hasta su destino.",
    stops: [
      {
        marker: "Inicio",
        place: "Tu operación",
        title: "Nos cuentas qué mover",
        body: "Qué necesitas mover, desde dónde y hacia dónde: con eso proponemos la mejor opción en tiempo y costo.",
      },
      {
        marker: "Selección",
        place: "Gestión de proveedores",
        title: "El transportista correcto",
        body: "Una red de transportistas confiables, elegidos por la seguridad y el costo de tu operación.",
      },
      {
        marker: "Traslado",
        place: "Tierra, cruce o mar",
        title: "Dentro y fuera de México",
        body: "Transporte terrestre nacional, cruce internacional y embarques marítimos con su conexión terrestre.",
        tags: ["Terrestre nacional", "Cruce internacional", "Marítimo"],
      },
      {
        marker: "Control",
        place: "Coordinación operativa",
        title: "Seguimiento de cada carga",
        body: "De la asignación a la entrega, para que tengas control y respuesta en cada embarque.",
      },
      {
        marker: "Entrega",
        place: "Destino",
        title: "Eficiencia en cada carga",
        body: "Nos enfocamos en optimizar costos logísticos y mejorar tiempos de entrega.",
      },
    ],
  },
};

export default spec;
