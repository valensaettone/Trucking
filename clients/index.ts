import type { Client } from "../lib/client";

import relianceExpress from "./reliance-express";
import litesLogisticsC359 from "./lites-logistics-c359";
import transportesDasa819b from "./transportes-dasa-819b";
import refLogistics2aa1 from "./ref-logistics-2aa1";
import mnTrucking5eb5 from "./mn-trucking-5eb5";
import brokermx00c0 from "./brokermx-00c0";
import transportesKF62b from "./transportes-k-f62b";

/**
 * Every published prospect page. `scripts/new-client.mjs` appends to this
 * list; one entry here is one statically generated route `/<slug>`.
 */
export const CLIENTS: Client[] = [relianceExpress, litesLogisticsC359, transportesDasa819b, refLogistics2aa1, mnTrucking5eb5, brokermx00c0, transportesKF62b];

export function getClient(slug: string): Client | undefined {
  return CLIENTS.find((c) => c.slug === slug);
}
