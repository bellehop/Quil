const maliciousPatterns = [
  /(\%27)|(\')|(\-\-)|(\%23)|(#)/i,
  /((\%3D)|(=))[^\n]*((\%27)|(\')|(\-\-)|(\%3B)|(;))/i,
  /\w*((\%27)|(\'))((\%6F)|o|(\%4F))((\%72)|r|(\%52))/i,
  /((\%27)|(\'))\s*;\s*drop\s+/i,
  /<script[\s\S]*?>[\s\S]*?<\/script>/gi,
  /javascript\s*:/gi,
  /on\w+\s*=\s*/gi,
];

const badUserAgents = [
  "python",
  "httpclient",
  "scraper",
  "curl",
  "wget",
  "petalbot",
];

export default async (request, context) => {
  const url = new URL(request.url);
  const userAgent = request.headers.get("user-agent") || "";
  const ip = context.ip;

  if (badUserAgents.some((bad) => userAgent.toLowerCase().includes(bad))) {
    return new Response("Forbidden", { status: 403 });
  }

  const queryString = url.search + url.hash;
  let bodyText = "";
  if (request.method !== "GET" && request.method !== "HEAD") {
    const bodyClone = request.clone();
    bodyText = await bodyClone.text();
  }
  const fullPayload = queryString + " " + bodyText;
  if (maliciousPatterns.some((pattern) => pattern.test(fullPayload))) {
    return new Response("Forbidden", { status: 403 });
  }

  return context.next();
};

export const config = {
  path: "/*",
};
