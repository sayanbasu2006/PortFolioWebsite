export function createContactHandlers(options: {
  config: {
    apiKey: string;
    from: string;
    to: string;
    origin?: string;
    trustedIpHeader?: string;
  } | null;
  fetcher?: typeof fetch;
  now?: () => number;
  timeoutMs?: number;
}): { GET: () => Response; POST: (request: Request) => Promise<Response> };
