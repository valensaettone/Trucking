import type { Client } from "../lib/client";

import litesLogistics from "./Lites_Logistics";
import transportesDASA from "./Transportes_DASA";
import refLogistics from "./REF_Logistics";
import mnTrucking from "./MN_Trucking";
import brokermx from "./BrokerMx";
import transportesK from "./Transportes_K";
import relianceExpress from "./Reliance_Express";
import fournierTrucking from "./Fournier_Trucking";
import zumacTransporte from "./ZUMAC_Transporte";
import stonex from "./Stonex";

/**
 * Every published prospect page. `scripts/new-client.mjs` appends to this
 * list; one entry here is one statically generated route `/<slug>`.
 */
export const CLIENTS: Client[] = [litesLogistics, transportesDASA, refLogistics, mnTrucking, brokermx, transportesK, relianceExpress, fournierTrucking, zumacTransporte, stonex];

export function getClient(slug: string): Client | undefined {
  return CLIENTS.find((c) => c.slug === slug);
}
