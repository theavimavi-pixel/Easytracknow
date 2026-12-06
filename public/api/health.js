import { json, isLiveProviderConfigured } from "../_lib/provider.js";

export async function onRequestGet({ env }) {
  const live = isLiveProviderConfigured(env);
  return json({
    ok: true,
    service: "easy-track-now-api",
    data_mode: live ? "PROVIDER_CONFIGURED" : "DEMO",
    provider: live ? "railradar" : null,
    timestamp: new Date().toISOString()
  });
}
