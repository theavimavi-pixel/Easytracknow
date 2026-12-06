import { searchTrains } from "../_lib/provider.js";

export async function onRequestGet({ request, env }) {
  const query = new URL(request.url).searchParams.get("q") || "";
  if (query.length > 100) {
    return new Response(JSON.stringify({ error: "QUERY_TOO_LONG" }), {
      status: 400, headers: { "content-type": "application/json; charset=utf-8" }
    });
  }
  return searchTrains(query, env);
}
