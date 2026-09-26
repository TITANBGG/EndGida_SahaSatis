import { env } from "cloudflare:workers";

type StoredRecord = {
  id: string;
  kind: string;
  data: string;
  updated_at: string;
  updated_by: string;
};

function database() {
  if (!env.DB) throw new Error("D1 binding is unavailable");
  return env.DB;
}

export async function listRecords() {
  const result = await database().prepare(
    "SELECT id, kind, data, updated_at, updated_by FROM records ORDER BY updated_at DESC LIMIT 5000"
  ).all<StoredRecord>();
  return result.results.map(row => ({
    id: row.id,
    kind: row.kind,
    data: JSON.parse(row.data),
    updatedAt: row.updated_at,
    updatedBy: row.updated_by,
  }));
}

export async function writeRecord(id: string, kind: string, data: unknown, userId: string) {
  const updatedAt = new Date().toISOString();
  await database().prepare(
    "INSERT INTO records (id, kind, data, updated_at, updated_by) VALUES (?, ?, ?, ?, ?) ON CONFLICT(id) DO UPDATE SET kind=excluded.kind, data=excluded.data, updated_at=excluded.updated_at, updated_by=excluded.updated_by"
  ).bind(id, kind, JSON.stringify(data), updatedAt, userId).run();
  return { id, kind, data, updatedAt, updatedBy: userId };
}

export async function writeRecords(items: Array<{ id: string; kind: string; data: unknown }>, userId: string) {
  const updatedAt = new Date().toISOString();
  const query = "INSERT INTO records (id, kind, data, updated_at, updated_by) VALUES (?, ?, ?, ?, ?) ON CONFLICT(id) DO UPDATE SET kind=excluded.kind, data=excluded.data, updated_at=excluded.updated_at, updated_by=excluded.updated_by";
  await database().batch(items.map(item => database().prepare(query).bind(item.id, item.kind, JSON.stringify(item.data), updatedAt, userId)));
  return items.length;
}

export async function removeRecord(id: string) {
  await database().prepare("DELETE FROM records WHERE id = ?").bind(id).run();
}
