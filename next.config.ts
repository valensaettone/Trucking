import type { NextConfig } from "next";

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
    ];
  },
};

export default nextConfig;
