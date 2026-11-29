import client from "@/clients/Reliance_Express";

/**
 * What the three Reliance Express variants share, in English like their
 * page. Facts from clients/Reliance_Express.ts (the original hand-made
 * proposal for Reliance Express Ltd., relianceexpress.ca). The clip in
 * public/video/reliance-express/ was made for them (their logo is on the
 * trailer); the other photos are from Unsplash (free licence).
 */
export { client };

export const LOGO = { src: "/clients/Reliance_Express/logo.png", width: 700, height: 307 };
export const LOGO_LIGHT = { src: "/clients/Reliance_Express/logo-light.png", width: 700, height: 307 };

export const EMAIL = "info@relianceexpress.ca";
export const OFFICE = "Toronto, Ontario, Canada";

export const VIDEO = "/video/reliance-express/hero-scrub.mp4";
export const VIDEO_SM = "/video/reliance-express/hero-scrub-sm.mp4";
export const POSTER = "/video/reliance-express/hero-poster.jpg";

export const photo = (name: string) => `/clients/Reliance_Express/photos/${name}.webp`;

export const SERVICES = client.services.items;
export const FEATURE = client.services.feature;
export const WHY = client.why;
