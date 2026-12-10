const UPSTREAM_HOST = "fastorder-dashboard.vercel.app";

export async function onRequest(context) {
  const req = context.request;
  const incomingUrl = new URL(req.url);
  const targetUrl = new URL(incomingUrl.pathname + incomingUrl.search, `https://${UPSTREAM_HOST}`);

  const headers = new Headers(req.headers);
  headers.delete("host");
  headers.set("x-forwarded-host", incomingUrl.host);
  headers.set("x-forwarded-proto", "https");

  const init = {
    method: req.method,
    headers,
    redirect: "manual",
  };
  if (req.method !== "GET" && req.method !== "HEAD") {
    init.body = req.body;
  }

  const upstreamRes = await fetch(targetUrl.toString(), init);
  const resHeaders = new Headers(upstreamRes.headers);

  const location = resHeaders.get("location");
  if (location && location.includes(UPSTREAM_HOST)) {
    resHeaders.set("location", location.replaceAll(UPSTREAM_HOST, incomingUrl.host));
  }

  // Strip Domain attribute on Set-Cookie so auth cookies bind to the *.pages.dev host
  const setCookies = upstreamRes.headers.getSetCookie ? upstreamRes.headers.getSetCookie() : [];
  if (setCookies.length > 0) {
    resHeaders.delete("set-cookie");
    for (const cookie of setCookies) {
      resHeaders.append("set-cookie", cookie.replace(/;\s*Domain=[^;]+/gi, ""));
    }
  }

  return new Response(upstreamRes.body, {
    status: upstreamRes.status,
    statusText: upstreamRes.statusText,
    headers: resHeaders,
  });
}
