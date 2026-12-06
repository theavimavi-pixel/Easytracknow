import { getTrainStatus, json } from "../../../_lib/provider.js";

export async function onRequestGet({ params, env }) {
  const id = String(params.id || "").trim();
  if (!/^\d{1,8}$/.test(id)) return json({ error: "INVALID_TRAIN_NUMBER" }, 400);
  return getTrainStatus(id, env);
}
