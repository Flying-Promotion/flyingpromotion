import { createSign } from "node:crypto";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type BriefPayload = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  scope?: unknown;
  company_website?: unknown;
};

function getWebAppUrl(): string | undefined {
  for (const key of [
    "GOOGLE_SHEETS_WEB_APP_URL",
    "GOOGLE_SHEET_WEB_APP_URL",
    "GOOGLE_SHEETS_SCRIPT_URL",
    "GOOGLE_SHEET_URL",
    "GOOGLE_SHEET_LINK",
  ]) {
    const raw = process.env[key]?.trim();
    if (raw && /^https:\/\/script\.google\.com\//.test(raw)) return raw;
  }
  return undefined;
}

function getSheetId(): string | null {
  for (const key of [
    "GOOGLE_SHEET_ID",
    "GOOGLE_SHEETS_ID",
    "GOOGLE_SHEET_URL",
    "GOOGLE_SHEET_LINK",
    "GOOGLE_SHEETS_URL",
  ]) {
    const raw = process.env[key]?.trim();
    if (!raw) continue;
    const match = raw.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
    if (match) return match[1];
    if (/^[a-zA-Z0-9-_]{20,}$/.test(raw)) return raw;
  }
  return null;
}

function base64url(input: string | Buffer): string {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

async function getGoogleAccessToken(serviceEmail: string, privateKey: string): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const header = base64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = base64url(
    JSON.stringify({
      iss: serviceEmail,
      scope: "https://www.googleapis.com/auth/spreadsheets",
      aud: "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 3600,
    })
  );
  const unsigned = `${header}.${claim}`;
  const signer = createSign("RSA-SHA256");
  signer.update(unsigned);
  signer.end();
  const signature = signer
    .sign(privateKey)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
  const assertion = `${unsigned}.${signature}`;

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
    cache: "no-store",
  });
  const data = (await res.json().catch(() => null)) as
    | { access_token?: string; error?: string; error_description?: string }
    | null;
  if (!res.ok || !data?.access_token) {
    throw new Error(data?.error_description || data?.error || "Failed to obtain Google access token");
  }
  return data.access_token;
}

async function appendRowWithToken(
  sheetId: string,
  tab: string,
  row: string[],
  token: string
): Promise<Response> {
  const range = encodeURIComponent(`${tab}!A:G`);
  return fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/${range}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ values: [row] }),
      cache: "no-store",
    }
  );
}

async function appendViaSheetsApi(params: {
  sheetId: string;
  serviceEmail: string;
  privateKey: string;
  row: string[];
}): Promise<void> {
  const { sheetId, serviceEmail, privateKey, row } = params;
  const token = await getGoogleAccessToken(serviceEmail, privateKey);
  const tab = process.env.GOOGLE_SHEETS_TAB_NAME?.trim() || "Sheet1";

  let res = await appendRowWithToken(sheetId, tab, row, token);

  if (!res.ok) {
    const firstError = (await res.json().catch(() => null)) as
      | { error?: { message?: string; status?: string } }
      | null;

    // The tab name may be localized (e.g. "Feuille 1"). Fall back to the first tab.
    if (res.status === 400) {
      const metaRes = await fetch(
        `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}?fields=sheets.properties.title`,
        { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" }
      );
      const meta = (await metaRes.json().catch(() => null)) as
        | { sheets?: { properties?: { title?: string } }[] }
        | null;
      const firstTab = meta?.sheets?.[0]?.properties?.title;
      if (firstTab && firstTab !== tab) {
        res = await appendRowWithToken(sheetId, firstTab, row, token);
        if (res.ok) return;
      }
    }

    throw new Error(firstError?.error?.message || `Google Sheets API responded with ${res.status}`);
  }
}

async function appendViaWebApp(
  url: string,
  payload: {
    timestamp: string;
    name: string;
    email: string;
    scope: string;
    message: string;
    source: string;
    userAgent: string;
  }
): Promise<void> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    redirect: "follow",
    cache: "no-store",
  });

  const text = await res.text();
  if (!res.ok) {
    throw new Error(`Google Sheets web app responded with ${res.status}`);
  }

  let parsed: { ok?: boolean; error?: string } | null = null;
  try {
    parsed = JSON.parse(text);
  } catch {
    parsed = null;
  }

  if (parsed && parsed.ok === false) {
    throw new Error(parsed.error || "Google Sheets web app rejected the submission");
  }
  if (!parsed && /<html/i.test(text)) {
    throw new Error(
      "Google Sheets web app returned an HTML page. Check the deployment access (Anyone) and that the URL ends with /exec."
    );
  }
}

export async function POST(request: Request) {
  let body: BriefPayload;
  try {
    body = (await request.json()) as BriefPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const scope = typeof body.scope === "string" ? body.scope.trim() : "";
  const honeypot = typeof body.company_website === "string" ? body.company_website.trim() : "";

  if (honeypot) {
    return NextResponse.json({ ok: true });
  }
  if (name.length < 2 || name.length > 120) {
    return NextResponse.json({ ok: false, error: "Please enter your name." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email) || email.length > 200) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  }
  if (message.length > 4000) {
    return NextResponse.json({ ok: false, error: "Message is too long (4000 characters max)." }, { status: 400 });
  }
  if (scope.length > 300) {
    return NextResponse.json({ ok: false, error: "Scope is too long." }, { status: 400 });
  }

  const timestamp = new Date().toISOString();
  const resolvedScope = scope || "General product & design inquiry";
  const source = "almosthuman.tech";
  const userAgent = (request.headers.get("user-agent") || "").slice(0, 300);
  const row = [timestamp, name, email, resolvedScope, message, source, userAgent];

  try {
    const webAppUrl = getWebAppUrl();
    if (webAppUrl) {
      await appendViaWebApp(webAppUrl, {
        timestamp,
        name,
        email,
        scope: resolvedScope,
        message,
        source,
        userAgent,
      });
      return NextResponse.json({ ok: true });
    }

    const sheetId = getSheetId();
    const serviceEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim();
    const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n").trim();

    if (sheetId && serviceEmail && privateKey) {
      await appendViaSheetsApi({ sheetId, serviceEmail, privateKey, row });
      return NextResponse.json({ ok: true });
    }

    console.error(
      "[brief] Google Sheets is not configured. Set GOOGLE_SHEETS_WEB_APP_URL (Apps Script /exec URL), or GOOGLE_SHEET_URL/GOOGLE_SHEET_ID + GOOGLE_SERVICE_ACCOUNT_EMAIL + GOOGLE_PRIVATE_KEY in .env.local."
    );
    return NextResponse.json(
      {
        ok: false,
        error: "The brief form is not connected to Google Sheets yet. Please email us at office@almosthuman.tech.",
      },
      { status: 503 }
    );
  } catch (err) {
    console.error("[brief] Failed to store submission:", err);
    return NextResponse.json(
      { ok: false, error: "We could not save your brief just now. Please try again or email office@almosthuman.tech." },
      { status: 502 }
    );
  }
}
