/**
 * Prints what machine-gun-api knows about a lead, as JSON: the company (name,
 * phone, address, site, Google rating), the contacts and every reply they
 * sent to a campaign. Read-only: it only runs SELECTs.
 *
 * It borrows machine-gun-api's Prisma client and `.env`, so that repo must be
 * checked out next to this one (or point MGA_DIR at it) with its
 * dependencies installed.
 *
 * Usage:  npm run lead -- <email | domain | company name>
 *   npm run lead -- d.licea@lites.com.mx
 *   npm run lead -- mntrucking.mx
 *   npm run lead -- "REF Logistics"
 */

import { createRequire } from "node:module";
import path from "node:path";

const MGA = path.resolve(process.env.MGA_DIR ?? path.join(process.cwd(), "..", "machine-gun-api"));
const require = createRequire(path.join(MGA, "package.json"));

const query = process.argv.slice(2).join(" ").trim();
if (!query) {
  console.error("Usage: npm run lead -- <email | domain | company name>");
  process.exit(1);
}

require("dotenv").config({ path: path.join(MGA, ".env"), quiet: true });
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient({ log: ["error"] });

// "www.lites.com.mx/", "https://lites.com.mx" and "lites.com.mx" all match.
const domain = query
  .replace(/^https?:\/\//i, "")
  .replace(/^www\./i, "")
  .replace(/\/.*$/, "")
  .toLowerCase();
const isEmail = query.includes("@");
const isDomain = !isEmail && /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(domain);

try {
  const places = await prisma.$queryRawUnsafe(
    `select distinct p.id, p.name, p."phoneNumber" phone, p."internationalPhone" "intlPhone",
        coalesce(p."formattedAddress", p.address) address, p.city, p.country,
        p.website, p.domain, p.category, p.types, p.rating, p."userRatingsTotal" reviews,
        p."openingHours" "openingHours"
     from places p
     left join place_contacts pc on pc."placeId" = p.id
     left join contact_emails ce on ce."placeContactId" = pc.id
     where ${
       isEmail
         ? `lower(ce.email) = lower($1)`
         : isDomain
           ? `lower(p.domain) = $1 or lower(p.website) like '%' || $1 || '%' or lower(ce.email) like '%@' || $1`
           : `p.name ilike '%' || $1 || '%'`
     }
     limit 5`,
    isEmail ? query : isDomain ? domain : query,
  );

  if (!places.length) {
    console.error(`No place found for "${query}".`);
    process.exit(2);
  }

  const out = [];
  for (const place of places) {
    const contacts = await prisma.$queryRawUnsafe(
      `select distinct ce.email, ce."firstName", ce."lastName", ce."verificationStatus" status
       from contact_emails ce join place_contacts pc on pc.id = ce."placeContactId"
       where pc."placeId" = $1`,
      place.id,
    );
    const replies = await prisma.$queryRawUnsafe(
      `select c.name campaign, ce.email, ev."receivedAt" at,
          ev.metadata->>'replyFrom' "from", ev.metadata->>'replySubject' subject,
          ev.metadata->>'replyText' text, r."replyReview" review
       from email_events ev
       join campaign_emails e on e.id = ev."campaignEmailId"
       join campaign_recipients r on r.id = e."recipientId"
       join campaigns c on c.id = r."campaignId"
       join contact_emails ce on ce.id = r."contactEmailId"
       join place_contacts pc on pc.id = ce."placeContactId"
       where pc."placeId" = $1 and ev."eventType" = 'REPLY'
       order by ev."receivedAt"`,
      place.id,
    );
    out.push({ ...place, contacts, replies });
  }

  console.log(JSON.stringify(out, null, 2));
} finally {
  await prisma.$disconnect();
}
