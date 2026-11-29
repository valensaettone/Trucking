import client from "@/clients/Transportes_DASA";
import type { HeroMap } from "@/lib/client";

import { FONT, fromClient } from "../shared/from-client";
import type { Spec } from "../shared/spec";

/*
 * Transportes DASA: own fleet out of Monterrey, automotive and industrial
 * freight. Their red, Archivo set wide and heavy like the side of a trailer.
 * Panorama is white with their six lanes on the map; Cotizador is a warm
 * charcoal; Recorrido a steel-blue night. All facts from
 * clients/Transportes_DASA.ts.
 */

const PHONE = "tel:+528135835069";

const DESTINOS = ["Cd. Juárez", "Chihuahua", "Torreón", "Durango", "San Luis Potosí", "Querétaro", "Otro destino"];

const spec: Spec = {
  ...fromClient(client, [
    { label: "Oficina", value: "Senda de la Alegría 6039, Villa Las Fuentes, Monterrey" },
    { label: "Teléfono y WhatsApp", value: "81 3583 5069", href: PHONE },
    {
      label: "Correo",
      value: "info@transportesdasa.com.mx",
      href: "mailto:info@transportesdasa.com.mx",
    },
  ]),
  font: {
    display: FONT.archivo,
    body: FONT.archivo,
    stretch: "112%",
    weight: 800,
    tracking: "-0.02em",
  },

  palettes: {
    panorama: {
      bg: "#ffffff",
      surface: "#f4f1f0",
      ink: "#1a1311",
      muted: "#5c514d",
      line: "#e5dfdc",
      accent: "#ee302a",
      onAccent: "#ffffff",
      accentText: "#c41d17",
    },
    cotizador: {
      bg: "#1e1716",
      surface: "#291f1d",
      ink: "#f7efed",
      muted: "rgba(247, 239, 237, 0.7)",
      line: "rgba(247, 239, 237, 0.15)",
      accent: "#ee302a",
      onAccent: "#ffffff",
      accentText: "#ff6b61",
    },
    recorrido: {
      bg: "#111827",
      surface: "#172036",
      ink: "#eef1f7",
      muted: "rgba(238, 241, 247, 0.7)",
      line: "rgba(238, 241, 247, 0.15)",
      accent: "#ee302a",
      onAccent: "#ffffff",
      accentText: "#ff6b61",
    },
  },

  cta: "Cotizar flete",
  call: { label: "Teléfono", value: "81 3583 5069", href: PHONE },

  hero: {
    place: "Monterrey, Nuevo León",
    title: client.hero.title,
    lede: client.hero.lede,
    facts: [
      { term: "Flota propia", detail: "De 1 tonelada a cajas de 53′." },
      { term: "Fletes directos", detail: "Sin transbordos, a todo México." },
      { term: "Aduana de Monterrey", detail: "Acceso para importar y exportar." },
    ],
  },
  centerpiece: {
    kind: "map",
    map: client.hero.media as HeroMap,
    caption: "Rutas constantes desde Monterrey al norte, La Laguna y el Bajío.",
  },

  quote: {
    title: "Cotiza tu flete",
    fields: [
      { id: "origen", label: "Origen", kind: "text", initial: "Monterrey" },
      { id: "destino", label: "Destino", kind: "select", options: DESTINOS },
      { id: "equipo", label: "Equipo", kind: "chips", options: ["Unidad de 1 t", "Caja 48′", "Caja 53′"] },
      { id: "carga", label: "Tipo de carga", kind: "chips", options: ["Automotriz", "Industrial", "Otra"] },
    ],
    summary: "De {origen} a {destino}, {equipo}, carga {carga}",
  },
  lanes: [
    { from: "Monterrey", to: "Cd. Juárez", detail: "Norte y Frontera" },
    { from: "Monterrey", to: "Chihuahua", detail: "Norte y Frontera" },
    { from: "Monterrey", to: "Torreón", detail: "Zona Lagunera" },
    { from: "Monterrey", to: "Durango", detail: "Zona Lagunera" },
    { from: "Monterrey", to: "San Luis Potosí", detail: "Bajío Industrial" },
    { from: "Monterrey", to: "Querétaro", detail: "Bajío Industrial" },
  ],

  journey: {
    title: "Directo, de Monterrey a tu planta",
    lede: "Así sale tu carga con DASA: nuestra unidad, nuestra ruta y sin transbordos de por medio.",
    stops: [
      {
        marker: "Salida",
        place: "Monterrey",
        title: "Sale de nuestra base",
        body: "Salidas directas desde Monterrey a cualquier punto de México, coordinadas por nuestro equipo.",
      },
      {
        marker: "Equipo",
        place: "Flota propia",
        title: "De 1 tonelada a 53′",
        body: "Unidades ligeras y cajas de 48′ y 53′, nuestras: la capacidad no depende de terceros.",
        tags: ["Unidad de 1 t", "Caja 48′", "Caja 53′"],
      },
      {
        marker: "Ruta",
        place: "Norte, La Laguna y el Bajío",
        title: "Rutas constantes",
        body: "Corredores fijos hacia Cd. Juárez, Chihuahua, Torreón, Durango, San Luis Potosí y Querétaro.",
        tags: ["Norte y Frontera", "Zona Lagunera", "Bajío Industrial"],
      },
      {
        marker: "Aduana",
        place: "Aduana de Monterrey",
        title: "Importación y exportación",
        body: "Con acceso en la aduana de Monterrey, tus mercancías llegan a su destino de forma precisa.",
      },
      {
        marker: "Entrega",
        place: "Tu planta",
        title: "Carga automotriz e industrial",
        body: "Nuestra especialidad: componentes industriales y carga automotriz para la manufactura.",
      },
    ],
  },
};

export default spec;
