import type { ComponentType } from "react";

import { VARIANT_LIST } from "./list";
import TKGaleria from "./Transportes_K/galeria";
import TKBoleto from "./Transportes_K/boleto";
import TKRuta from "./Transportes_K/ruta";
import LitesGuia from "./Lites_Logistics/guia";
import LitesSalidas from "./Lites_Logistics/salidas";
import LitesMundo from "./Lites_Logistics/mundo";
import DasaFlota from "./Transportes_DASA/flota";
import DasaCarretera from "./Transportes_DASA/carretera";
import DasaPlanta from "./Transportes_DASA/planta";
import RefControl from "./REF_Logistics/control";
import RefRed from "./REF_Logistics/red";
import RefNombre from "./REF_Logistics/nombre";
import MnHoras from "./MN_Trucking/horas";
import MnBodega from "./MN_Trucking/bodega";
import MnFrontera from "./MN_Trucking/frontera";
import BmxPedimento from "./BrokerMx/pedimento";
import BmxPuertos from "./BrokerMx/puertos";
import BmxLista from "./BrokerMx/lista";
import RelCinema from "./Reliance_Express/cinema";
import RelDispatch from "./Reliance_Express/dispatch";
import RelToronto from "./Reliance_Express/toronto";
import FtTermometro from "./Fournier_Trucking/termometro";
import FtTrailer from "./Fournier_Trucking/trailer";
import FtFamilia from "./Fournier_Trucking/familia";
import ZmAsientos from "./ZUMAC_Transporte/asientos";
import ZmVigilada from "./ZUMAC_Transporte/vigilada";
import ZmQueretaro from "./ZUMAC_Transporte/queretaro";
import SxTender from "./Stonex/tender";
import SxDoor from "./Stonex/door";
import SxInland from "./Stonex/inland";

/**
 * The three designs of each client's proposal, each one built for that
 * company alone (variants/<slug>/), sharing only small parts (variants/shared). They live at
 * `/<slug>/<n>`, a switcher on each lets the prospect compare them, and the
 * client's root `/<slug>` redirects to the first one (see `list.ts`).
 */
export type Variant = {
  /** URL segment: "1", "2", "3". */
  id: string;
  /** Short name shown in the switcher. */
  name: string;
  Page: ComponentType;
};

/** Page component per `<slug>/<id>`, for every entry in `VARIANT_LIST`. */
const PAGES: Record<string, ComponentType> = {
  "Transportes_K/1": TKGaleria,
  "Transportes_K/2": TKBoleto,
  "Transportes_K/3": TKRuta,
  "Lites_Logistics/1": LitesGuia,
  "Lites_Logistics/2": LitesSalidas,
  "Lites_Logistics/3": LitesMundo,
  "Transportes_DASA/1": DasaFlota,
  "Transportes_DASA/2": DasaCarretera,
  "Transportes_DASA/3": DasaPlanta,
  "REF_Logistics/1": RefControl,
  "REF_Logistics/2": RefRed,
  "REF_Logistics/3": RefNombre,
  "MN_Trucking/1": MnHoras,
  "MN_Trucking/2": MnBodega,
  "MN_Trucking/3": MnFrontera,
  "BrokerMx/1": BmxPedimento,
  "BrokerMx/2": BmxPuertos,
  "BrokerMx/3": BmxLista,
  "Reliance_Express/1": RelCinema,
  "Reliance_Express/2": RelDispatch,
  "Reliance_Express/3": RelToronto,
  "Fournier_Trucking/1": FtTermometro,
  "Fournier_Trucking/2": FtTrailer,
  "Fournier_Trucking/3": FtFamilia,
  "ZUMAC_Transporte/1": ZmAsientos,
  "ZUMAC_Transporte/2": ZmVigilada,
  "ZUMAC_Transporte/3": ZmQueretaro,
  "Stonex/1": SxTender,
  "Stonex/2": SxDoor,
  "Stonex/3": SxInland,
};

export const VARIANTS: Record<string, Variant[]> = Object.fromEntries(
  Object.entries(VARIANT_LIST).map(([slug, list]) => [
    slug,
    list.map((v) => {
      const Page = PAGES[`${slug}/${v.id}`];
      if (!Page) throw new Error(`Variant ${slug}/${v.id} has no page in variants/index.ts`);
      return { ...v, Page };
    }),
  ]),
);

export function getVariant(slug: string, id: string) {
  return VARIANTS[slug]?.find((v) => v.id === id);
}
