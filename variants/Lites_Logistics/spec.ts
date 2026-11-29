import client from "@/clients/Lites_Logistics";
import type { HeroMap } from "@/lib/client";

import { FONT, fromClient } from "../shared/from-client";
import type { Spec } from "../shared/spec";

/*
 * Lites Logistics: a Monterrey forwarder that sells speed and a real person
 * on the phone. Their green, Geist set tight (technical, fast). Panorama is
 * white with their lanes on a world map; Cotizador is a deep forest ground;
 * Recorrido is the night over the sea and the air, petrol blue. All facts
 * from clients/Lites_Logistics.ts.
 */

const WHATSAPP = "https://wa.me/528115399992";

const spec: Spec = {
  ...fromClient(client, [
    { label: "Oficina", value: "Av. Eugenio Garza Sada 3820, int. 801, Monterrey, N.L." },
    { label: "WhatsApp", value: "+52 811 539 9992", href: WHATSAPP },
    { label: "Correo", value: "d.licea@lites.com.mx", href: "mailto:d.licea@lites.com.mx" },
  ]),
  font: { display: FONT.geist, body: FONT.geist, weight: 600, tracking: "-0.045em" },

  palettes: {
    panorama: {
      bg: "#ffffff",
      surface: "#eff4f1",
      ink: "#0c1a13",
      muted: "#4b5b52",
      line: "#d9e2dc",
      accent: "#39ff7e",
      onAccent: "#0c1a13",
      accentText: "#0a7a3a",
    },
    cotizador: {
      bg: "#0b2a1c",
      surface: "#103727",
      ink: "#eaf6ee",
      muted: "rgba(234, 246, 238, 0.7)",
      line: "rgba(234, 246, 238, 0.16)",
      accent: "#39ff7e",
      onAccent: "#0b2a1c",
      accentText: "#5dff97",
    },
    recorrido: {
      bg: "#0a1c2a",
      surface: "#0e2a3c",
      ink: "#eef5f8",
      muted: "rgba(238, 245, 248, 0.7)",
      line: "rgba(238, 245, 248, 0.15)",
      accent: "#39ff7e",
      onAccent: "#0a1c2a",
      accentText: "#5dff97",
    },
  },

  cta: "Cotizar envío",
  call: { label: "WhatsApp", value: "WhatsApp +52 811 539 9992", href: WHATSAPP },

  hero: {
    place: "Monterrey, Nuevo León",
    title: "Movemos tu carga al mundo.",
    lede: client.hero.lede,
    facts: [
      { term: "Aire, mar y tierra", detail: "Un solo equipo en Monterrey." },
      { term: "On-Board Courier", detail: "Para envíos críticos, 24 h." },
      { term: "Respuesta en horas", detail: "Por WhatsApp o correo, sin call center." },
    ],
  },
  centerpiece: {
    kind: "map",
    map: client.hero.media as HeroMap,
    caption: "Rutas desde Monterrey a Norteamérica, Europa y Asia.",
  },

  quote: {
    title: "Arma tu cotización",
    fields: [
      {
        id: "servicio",
        label: "Servicio",
        kind: "chips",
        options: ["Carga aérea", "Carga marítima", "Transporte terrestre", "On-Board Courier"],
      },
      { id: "origen", label: "Origen", kind: "text", placeholder: "Ciudad o país", initial: "Monterrey" },
      { id: "destino", label: "Destino", kind: "text", placeholder: "Ciudad o país" },
      { id: "urgencia", label: "Urgencia", kind: "chips", options: ["Normal", "Urgente"] },
    ],
    summary: "{servicio}, de {origen} a {destino}, {urgencia}",
  },
  lanes: [
    { from: "Monterrey", to: "Nueva York", detail: "Norteamérica" },
    { from: "Monterrey", to: "Madrid", detail: "Europa" },
    { from: "Monterrey", to: "Shanghái", detail: "Asia" },
  ],

  journey: {
    title: "Así viaja tu carga",
    lede: "De tu almacén al destino final, con el mismo equipo de principio a fin y una persona real a quien llamar.",
    stops: [
      {
        marker: "Origen",
        place: "Tu cotización",
        title: "Respuesta en horas",
        body: "Analizamos ruta, tipo de carga y urgencia antes de cotizar, y te respondemos en horas por WhatsApp o correo.",
      },
      {
        marker: "Aduana",
        place: "Agencia aduanal",
        title: "Documentos en regla",
        body: "Documentación y cumplimiento completos: despacho rápido, sin cargos inesperados ni demoras.",
        tags: ["Despacho", "Cumplimiento", "Fracciones arancelarias"],
      },
      {
        marker: "Tránsito",
        place: "Aire, mar o tierra",
        title: "Tu carga en camino",
        body: "Carga aérea, marítima o terrestre por Norteamérica, Europa y Asia, con experiencia especial en el cruce MX–US.",
        tags: ["Carga aérea", "Carga marítima", "Frontera MX–US"],
      },
      {
        marker: "Urgente",
        place: "On-Board Courier",
        title: "Cuando no puede esperar",
        body: "Un mensajero dedicado viaja con tu envío crítico y lo entrega en persona.",
      },
      {
        marker: "Destino",
        place: "Última milla",
        title: "Entregado y confirmado",
        body: "Entrega final en cualquier parte de México, con rastreo en tiempo real y confirmación de entrega.",
      },
    ],
  },
};

export default spec;
