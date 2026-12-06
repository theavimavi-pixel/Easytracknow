// Cloudflare Worker entry point.
//
// Static files (index.html, assets/) are served by Workers Static Assets.
// Only /api/* reaches this script (see "run_worker_first" in wrangler.jsonc).
// The endpoint code lives in ./public and is reused unchanged: each handler
// receives the same { request, env, params } context it got under Pages Functions.
import { json } from "./public/_lib/provider.js";
import { onRequestGet as health } from "./public/api/health.js";
import { onRequestGet as search } from "./public/api/search.js";
import { onRequestGet as trainStatus } from "./public/api/train/[id]/status.js";
import { onRequestGet as trainRoute } from "./public/api/train/[id]/route.js";

function resolve(path) {
  if (path === "/api/health") return { handler: health, params: {} };
  if (path === "/api/search") return { handler: search, params: {} };
  const m = path.match(/^\/api\/train\/([^/]+)\/(status|route)$/);
  if (!m) return null;
  let id;
  try { id = decodeURIComponent(m[1]); } catch (e) { id = ""; }
  return { handler: m[2] === "status" ? trainStatus : trainRoute, params: { id: id } };
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, "") : url.pathname;

    if (path === "/api" || path.startsWith("/api/")) {
      if (request.method !== "GET" && request.method !== "HEAD") {
        const res = json({ error: "METHOD_NOT_ALLOWED" }, 405);
        res.headers.set("allow", "GET, HEAD");
        return res;
      }
      const hit = resolve(path);
      if (!hit) return json({ error: "NOT_FOUND" }, 404);

      const res = await hit.handler({
        request: request,
        env: env,
        params: hit.params,
        waitUntil: function (p) { ctx.waitUntil(p); }
      });
      return request.method === "HEAD"
        ? new Response(null, { status: res.status, headers: res.headers })
        : res;
    }

    // Safety net: anything that is not /api/* is a static file.
    if (env && env.ASSETS) return env.ASSETS.fetch(request);
    return new Response("Not found", { status: 404 });
  }
};
