import type { Client } from "../lib/client";

import litesLogistics from "./Lites_Logistics";

/**
 * Every published prospect page. `scripts/new-client.mjs` appends to this
 * list; one entry here is one statically generated route `/<slug>`.
 */
export const CLIENTS: Client[] = [litesLogistics];

export function getClient(slug: string): Client | undefined {
  return CLIENTS.find((c) => c.slug === slug);
}
