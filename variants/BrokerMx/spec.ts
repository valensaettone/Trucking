import client from "@/clients/BrokerMx";
import type { HeroMap } from "@/lib/client";

import { FONT, fromClient } from "../shared/from-client";
import type { Spec } from "../shared/spec";

/*
 * BrokerMx: customs and foreign trade from Querétaro, with logistics end to
 * end. Their blue, IBM Plex Sans (institutional, exact) for a company that
 * sells compliance. Panorama is white with the ports and border on the map;
 * Cotizador is a navy consultation; Recorrido an indigo night along an
 * import. All facts from clients/BrokerMx.ts.
 */

const PHONE = "tel:+524421044017";

const SERVICIOS = [
  "Despacho aduanal",
  "Padrón de importadores",
  "Logística internacional",
  "Almacenaje y depósito fiscal",
  "Distribución nacional",
];

const ENTRADAS = ["Manzanillo", "Veracruz", "Altamira", "Laredo", "Aeropuerto"];

const spec: Spec = {
  ...fromClient(client, [
    { label: "Oficina", value: "Blvd. Bernardo Quintana 300, Centro Sur, Querétaro" },
    { label: "Querétaro y CDMX", value: "+52 442 104 4017", href: PHONE },
    { label: "Correo", value: "contact@brokermx.com", href: "mailto:contact@brokermx.com" },
  ]),
  font: { display: FONT.plex, body: FONT.plex, weight: 600, tracking: "-0.025em" },

  palettes: {
    panorama: {
      bg: "#ffffff",
      surface: "#edf3f8",
      ink: "#0d1b2a",
      muted: "#4b5969",
      line: "#d8e1ea",
      accent: "#0a86c2",
      onAccent: "#ffffff",
      accentText: "#086f9f",
    },
    cotizador: {
      bg: "#0b1f33",
      surface: "#102a44",
      ink: "#edf4fa",
      muted: "rgba(237, 244, 250, 0.7)",
      line: "rgba(237, 244, 250, 0.15)",
      accent: "#0a86c2",
      onAccent: "#ffffff",
      accentText: "#5cbdee",
    },
    recorrido: {
      bg: "#17172f",
      surface: "#1f1f40",
      ink: "#f0f0f8",
      muted: "rgba(240, 240, 248, 0.7)",
      line: "rgba(240, 240, 248, 0.15)",
      accent: "#0a86c2",
      onAccent: "#ffffff",
      accentText: "#5cbdee",
    },
  },

  cta: "Consulta gratuita",
  call: { label: "Teléfono", value: "+52 442 104 4017", href: PHONE },

  hero: {
    place: "Querétaro, Querétaro",
    title: client.hero.title,
    lede: client.hero.lede,
    facts: [
      { term: "Más de 25 años", detail: "En comercio exterior." },
      { term: "Puerta a puerta", detail: "De origen a tu destino final." },
      { term: "Depósito fiscal", detail: "Almacenaje y distribución nacional." },
    ],
  },
  centerpiece: {
    kind: "map",
    map: client.hero.media as HeroMap,
    caption: "De los puertos y la frontera a Querétaro.",
  },

  quote: {
    title: "Prepara tu consulta",
    fields: [
      { id: "servicio", label: "Servicio", kind: "chips", options: SERVICIOS },
      { id: "origen", label: "Tu mercancía entra por", kind: "select", options: ENTRADAS },
      { id: "destino", label: "Destino", kind: "text", initial: "Querétaro" },
      { id: "mercancia", label: "Mercancía", kind: "text", placeholder: "Qué importas" },
    ],
    summary: "{servicio}: entrada por {origen}, destino {destino}, {mercancia}",
  },
  lanes: [
    { from: "Manzanillo", to: "Querétaro", detail: "Puerto del Pacífico" },
    { from: "Veracruz", to: "Querétaro", detail: "Puerto del Golfo" },
    { from: "Altamira", to: "Querétaro", detail: "Puerto del Golfo" },
    { from: "Laredo", to: "Querétaro", detail: "Frontera norte" },
  ],

  journey: {
    title: "Tu importación, paso a paso",
    lede: "Nos encargamos de cada paso: el trámite aduanal, el almacén y la entrega final, con un solo socio.",
    stops: [
      {
        marker: "Origen",
        place: "Tu proveedor",
        title: "Recolección en origen",
        body: "Puerta a puerta: de la recolección en origen a la entrega en tu destino final.",
      },
      {
        marker: "Llegada",
        place: "Puertos, frontera y aeropuertos",
        title: "Entrada a México",
        body: "Manzanillo, Veracruz, Altamira y el cruce de Laredo; aeropuertos de Ciudad de México, Toluca, Querétaro y Monterrey.",
        tags: ["Marítimo", "Terrestre", "Aéreo"],
      },
      {
        marker: "Aduana",
        place: "Despacho aduanal",
        title: "Cada trámite, en regla",
        body: "Clasificación arancelaria, padrón de importadores y despacho, con procesos eficientes, legales y en regla.",
      },
      {
        marker: "Almacén",
        place: "Depósito fiscal",
        title: "Almacenaje seguro",
        body: "Almacenamiento seguro, visibilidad de inventario y depósito fiscal en México.",
      },
      {
        marker: "Destino",
        place: "Todo México",
        title: "Distribución nacional",
        body: "Del puerto, la frontera o el aeropuerto hasta tu destino final.",
      },
    ],
  },
};

export default spec;
