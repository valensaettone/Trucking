import client from "@/clients/MN_Trucking";
import type { HeroWords } from "@/lib/client";

import { FONT, fromClient } from "../shared/from-client";
import type { Spec } from "../shared/spec";

/*
 * MN Trucking: storage and freight out of Tijuana, CTPAT FAST certified,
 * 24 hours, 20 years with the maquiladora industry. Their red, Barlow
 * Condensed for headings (the lettering of trailers and border signage)
 * over Geist. They name no destinations, so the Panorama plate is their
 * vocabulary and the Cotizador quotes services. All facts from
 * clients/MN_Trucking.ts.
 */

const PHONE = "tel:+526646247191";

const SERVICIOS = [
  "Transporte de carga nacional",
  "Fletes internacionales",
  "Almacenes y bodegas",
  "Mudanzas",
  "Servicio exprés",
  "Asesoría logística",
];

const spec: Spec = {
  ...fromClient(client, [
    { label: "Oficina", value: "Av. Murúa Martínez 1000, int. E, Campestre Murúa, Tijuana" },
    { label: "Teléfono", value: "664 624 7191", href: PHONE },
    { label: "Horario", value: "24 horas" },
  ]),
  font: { display: FONT.barlow, body: FONT.geist, weight: 700, tracking: "-0.005em" },

  palettes: {
    panorama: {
      bg: "#ffffff",
      surface: "#f2f3f5",
      ink: "#14161a",
      muted: "#55595f",
      line: "#e0e2e6",
      accent: "#e3000f",
      onAccent: "#ffffff",
      accentText: "#c8000d",
    },
    cotizador: {
      bg: "#16181d",
      surface: "#1f2229",
      ink: "#f1f2f4",
      muted: "rgba(241, 242, 244, 0.7)",
      line: "rgba(241, 242, 244, 0.15)",
      accent: "#ff0613",
      onAccent: "#ffffff",
      accentText: "#ff5a63",
    },
    recorrido: {
      bg: "#0d1b2a",
      surface: "#12263a",
      ink: "#eef3f7",
      muted: "rgba(238, 243, 247, 0.7)",
      line: "rgba(238, 243, 247, 0.15)",
      accent: "#ff0613",
      onAccent: "#ffffff",
      accentText: "#ff5a63",
    },
  },

  cta: "Cotizar flete",
  call: { label: "Teléfono", value: "664 624 7191", href: PHONE },

  hero: {
    place: "Tijuana, Baja California",
    title: client.hero.title,
    lede: client.hero.lede,
    facts: [
      { term: "CTPAT FAST", detail: "Certificación para el cruce internacional." },
      { term: "24 horas", detail: "Cuenta con nosotros a cualquier hora." },
      { term: "20 años", detail: "Con la industria maquiladora de Tijuana." },
    ],
  },
  centerpiece: {
    kind: "index",
    items: (client.hero.media as HeroWords).words,
    caption: "Almacenaje y transporte de carga en Tijuana, las 24 horas.",
  },

  quote: {
    title: "Cotiza tu flete o tu almacén",
    fields: [
      { id: "servicio", label: "Servicio", kind: "chips", options: SERVICIOS },
      { id: "origen", label: "Origen", kind: "text", initial: "Tijuana" },
      { id: "destino", label: "Destino", kind: "text", placeholder: "Ciudad o país" },
      { id: "equipo", label: "Unidad", kind: "chips", options: ["Tráiler", "Rabón", "Panel", "Caja seca"] },
    ],
    summary: "{servicio}: de {origen} a {destino}, {equipo}",
  },

  journey: {
    title: "Tu mercancía, siempre vigilada",
    lede: "Del andén a su destino: así cuidamos tu carga, con los permisos para moverla dentro de México y hacia el extranjero.",
    stops: [
      {
        marker: "Recolección",
        place: "Tijuana",
        title: "A tus horarios",
        body: "Recolectamos y entregamos como mejor se adecue a tus horarios, las 24 horas.",
      },
      {
        marker: "Resguardo",
        place: "Almacenes y bodegas",
        title: "Por meses o años",
        body: "Renta de almacenes para mantener tu mercancía segura bajo nuestro resguardo.",
      },
      {
        marker: "Cruce",
        place: "Frontera",
        title: "Certificación CTPAT FAST",
        body: "Permisos y licencias para el traslado internacional de tu mercancía.",
        tags: ["CTPAT FAST", "Fletes internacionales"],
      },
      {
        marker: "Ruta",
        place: "Nacional e internacional",
        title: "Unidades monitoreadas",
        body: "Rastreo satelital y circuito cerrado de TV en nuestras unidades: tráileres, rabones, panel y caja seca.",
        tags: ["Rastreo satelital", "CCTV"],
      },
      {
        marker: "Entrega",
        place: "Destino final",
        title: "En perfectas condiciones",
        body: "Con la aseguranza adecuada para cualquier tipo de maniobra.",
      },
    ],
  },
};

export default spec;
