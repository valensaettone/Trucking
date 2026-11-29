import type { NextConfig } from "next";

/** Slugs from before URLs were the company name, in case one was already sent. */
const LEGACY: Record<string, string> = {
  "reliance-express": "Reliance_Express",
  "lites-logistics-c359": "Lites_Logistics",
  "transportes-dasa-819b": "Transportes_DASA",
  "ref-logistics-2aa1": "REF_Logistics",
  "mn-trucking-5eb5": "MN_Trucking",
  "brokermx-00c0": "BrokerMx",
  "transportes-k-f62b": "Transportes_K",
};

const nextConfig: NextConfig = {
  // The domain only hosts prospect pages under /<slug>. The bare home has
  // nothing of its own (and must not list who we are pitching), so it sends
  // visitors to the agency. Temporary, so it can become a page later.
  async redirects() {
    return [
      {
        source: "/",
        destination: "https://www.visual-magnet.com",
        permanent: false,
      },
      // Other casings (/transportes_k) are handled in `proxy.ts`: these
      // sources match case-insensitively, so they cannot express that.
      ...Object.entries(LEGACY).map(([from, to]) => ({
        source: `/${from}`,
        destination: `/${to}`,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
