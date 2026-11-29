import type { Client } from "../lib/client";

import litesLogistics from "./Lites_Logistics";
import transportesDASA from "./Transportes_DASA";
import refLogistics from "./REF_Logistics";
import mnTrucking from "./MN_Trucking";
import brokermx from "./BrokerMx";

/**
 * Every published prospect page. `scripts/new-client.mjs` appends to this
 * list; one entry here is one statically generated route `/<slug>`.
 */
export const CLIENTS: Client[] = [litesLogistics, transportesDASA, refLogistics, mnTrucking, brokermx];

export function getClient(slug: string): Client | undefined {
  return CLIENTS.find((c) => c.slug === slug);
}
