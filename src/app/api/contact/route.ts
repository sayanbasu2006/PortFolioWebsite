import { emailAddress } from "@/data/closingChambers";
import { createContactHandlers } from "@/lib/server/contact.mjs";
import { siteOrigin } from "@/lib/site";

export const runtime = "nodejs";
export const maxDuration = 15;

const apiKey = process.env.RESEND_API_KEY?.trim();
const from = process.env.CONTACT_FROM?.trim();
const to = process.env.CONTACT_TO?.trim() || emailAddress;
const trustedIpHeader = process.env.CONTACT_TRUSTED_IP_HEADER?.trim().toLowerCase();

const handlers = createContactHandlers({
  config: apiKey && from ? {
    apiKey, from, to, origin: siteOrigin(),
    trustedIpHeader: trustedIpHeader && /^[a-z0-9-]+$/.test(trustedIpHeader) ? trustedIpHeader : undefined,
  } : null,
});

export const GET = handlers.GET;
export const POST = handlers.POST;
