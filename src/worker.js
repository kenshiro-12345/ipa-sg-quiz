const KEY_PATTERN = /^[a-zA-Z0-9_-]{4,128}$/;
const MAX_BODY_BYTES = 131072; // 128 KB

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

function sanitizePayload(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return null;
  }
  const studyAnswers =
    raw.studyAnswers && typeof raw.studyAnswers === "object" && !Array.isArray(raw.studyAnswers)
      ? raw.studyAnswers
      : {};
  const studyPrevAnswers =
    raw.studyPrevAnswers && typeof raw.studyPrevAnswers === "object" && !Array.isArray(raw.studyPrevAnswers)
      ? raw.studyPrevAnswers
      : {};
  const examAnswers =
    raw.examAnswers && typeof raw.examAnswers === "object" && !Array.isArray(raw.examAnswers)
      ? raw.examAnswers
      : {};
  const examRandomUids = Array.isArray(raw.examRandomUids)
    ? raw.examRandomUids.filter((id) => typeof id === "string").slice(0, 210)
    : [];
  const flags =
    raw.flags && typeof raw.flags === "object" && !Array.isArray(raw.flags)
      ? raw.flags
      : {};

  return {
    v: 1,
    updatedAt:
      typeof raw.updatedAt === "number" && Number.isFinite(raw.updatedAt)
        ? raw.updatedAt
        : Date.now(),
    studyAnswers,
    studyPrevAnswers,
    examScope: typeof raw.examScope === "string" ? raw.examScope.slice(0, 32) : "randomA48",
    examAnswers,
    examRandomUids,
    examSubmitted: Boolean(raw.examSubmitted),
    examElapsedSec:
      typeof raw.examElapsedSec === "number" && Number.isFinite(raw.examElapsedSec)
        ? Math.max(0, Math.floor(raw.examElapsedSec))
        : 0,
    flags
  };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/sync") {
      if (!env.SG_SYNC) {
        return jsonResponse({ error: "KV namespace SG_SYNC is not bound" }, 500);
      }

      const key = url.searchParams.get("key") || "";
      if (!KEY_PATTERN.test(key)) {
        return jsonResponse({ error: "Invalid sync key" }, 400);
      }

      const kvKey = `progress:${key}`;

      if (request.method === "GET") {
        const stored = await env.SG_SYNC.get(kvKey, "json");
        return jsonResponse({ data: stored ?? null }, 200);
      }

      if (request.method === "PUT") {
        const text = await request.text();
        if (text.length > MAX_BODY_BYTES) {
          return jsonResponse({ error: "Payload too large" }, 413);
        }

        let parsed;
        try {
          parsed = JSON.parse(text);
        } catch {
          return jsonResponse({ error: "Invalid JSON" }, 400);
        }

        const clean = sanitizePayload(parsed);
        if (!clean) {
          return jsonResponse({ error: "Invalid payload format" }, 400);
        }

        await env.SG_SYNC.put(kvKey, JSON.stringify(clean));
        return jsonResponse({ ok: true, updatedAt: clean.updatedAt }, 200);
      }

      return jsonResponse({ error: "Method not allowed" }, 405);
    }

    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }
    return new Response("Not found", { status: 404 });
  }
};
