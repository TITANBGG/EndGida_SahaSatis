import { listRecords, removeRecord, writeRecord, writeRecords } from "../../../db/records";

export const dynamic = "force-dynamic";

const kinds = new Set(["store", "product", "customer", "order", "coordinate"]);

function valid(item: { id?: unknown; kind?: unknown; data?: unknown }) {
  return typeof item.id === "string" && item.id.length <= 200 && /^[a-z]+:[^\s]+$/.test(item.id) && typeof item.kind === "string" && kinds.has(item.kind) && item.id.startsWith(item.kind + ":") && !!item.data && typeof item.data === "object" && JSON.stringify(item.data).length <= 20000;
}

function userId(request: Request) {
  return request.headers.get("oai-authenticated-user-id")?.trim() || null;
}

function json(data: unknown, status = 200) {
  return Response.json(data, { status, headers: { "cache-control": "no-store" } });
}

export async function GET(request: Request) {
  if (!userId(request)) return json({ error: "Oturum gerekli." }, 401);
  try { return json({ records: await listRecords() }); }
  catch (error) { console.error("records GET failed", error); return json({ error: "Kayıtlar şu an yüklenemiyor." }, 503); }
}

export async function PUT(request: Request) {
  const user = userId(request);
  if (!user) return json({ error: "Oturum gerekli." }, 401);
  try {
    const body = await request.json() as { id?: unknown; kind?: unknown; data?: unknown };
    if (!valid(body)) {
      return json({ error: "Kayıt biçimi geçersiz." }, 400);
    }
    return json({ record: await writeRecord(body.id as string, body.kind as string, body.data, user) });
  } catch (error) { console.error("records PUT failed", error); return json({ error: "Kayıt kaydedilemedi." }, 503); }
}

export async function POST(request: Request) {
  const user = userId(request);
  if (!user) return json({ error: "Oturum gerekli." }, 401);
  try {
    const body = await request.json() as { records?: unknown };
    if (!Array.isArray(body.records) || body.records.length > 100 || !body.records.every(item => item && typeof item === "object" && valid(item))) return json({ error: "Toplu kayıt biçimi geçersiz." }, 400);
    return json({ count: await writeRecords(body.records as Array<{ id: string; kind: string; data: unknown }>, user) });
  } catch (error) { console.error("records POST failed", error); return json({ error: "Toplu kayıtlar kaydedilemedi." }, 503); }
}

export async function DELETE(request: Request) {
  if (!userId(request)) return json({ error: "Oturum gerekli." }, 401);
  const id = new URL(request.url).searchParams.get("id") || "";
  if (!/^[a-z]+:[^\s]+$/.test(id) || id.length > 200 || !kinds.has(id.split(":")[0])) return json({ error: "Kayıt kimliği geçersiz." }, 400);
  try { await removeRecord(id); return json({ ok: true }); }
  catch (error) { console.error("records DELETE failed", error); return json({ error: "Kayıt silinemedi." }, 503); }
}
