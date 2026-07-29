import { cookies } from "next/headers";

const COOKIE_NAME = "sfkc_admin_session";
const SESSION_MAX_AGE = 60 * 60 * 24 * 7;

const ADMIN_USER = process.env.ADMIN_USER || "admin";
const ADMIN_PASS = process.env.ADMIN_PASS || "At123456";
const SECRET =
  process.env.ADMIN_SESSION_SECRET ||
  "sfkc-fallback-secret-CHANGE-IN-PROD-please-set-ADMIN_SESSION_SECRET";

const encoder = new TextEncoder();

let keyPromise: Promise<CryptoKey> | null = null;
function getKey(): Promise<CryptoKey> {
  if (!keyPromise) {
    keyPromise = crypto.subtle.importKey(
      "raw",
      encoder.encode(SECRET),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["sign", "verify"]
    );
  }
  return keyPromise;
}

function toHex(buf: ArrayBuffer): string {
  const bytes = new Uint8Array(buf);
  let out = "";
  for (const b of bytes) out += b.toString(16).padStart(2, "0");
  return out;
}

function fromHex(hex: string): ArrayBuffer {
  const buf = new ArrayBuffer(hex.length / 2);
  const view = new Uint8Array(buf);
  for (let i = 0; i < view.length; i++) view[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return buf;
}

async function sign(value: string): Promise<string> {
  const key = await getKey();
  const sig = await crypto.subtle.sign("HMAC", key, encoder.encode(value));
  return toHex(sig);
}

async function verify(value: string, sigHex: string): Promise<boolean> {
  if (!/^[0-9a-f]+$/i.test(sigHex) || sigHex.length % 2 !== 0) return false;
  const key = await getKey();
  return crypto.subtle.verify(
    "HMAC",
    key,
    fromHex(sigHex),
    encoder.encode(value)
  );
}

async function makeToken(): Promise<string> {
  const issued = Date.now().toString();
  const payload = `${ADMIN_USER}.${issued}`;
  const sig = await sign(payload);
  return `${payload}.${sig}`;
}

async function verifyToken(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [user, issued, sig] = parts;
  if (user !== ADMIN_USER) return false;
  const age = Date.now() - Number(issued);
  if (Number.isNaN(age) || age < 0 || age > SESSION_MAX_AGE * 1000) return false;
  return verify(`${user}.${issued}`, sig);
}

export function checkCredentials(user: string, pass: string): boolean {
  return user === ADMIN_USER && pass === ADMIN_PASS;
}

export async function createSession(): Promise<void> {
  const store = await cookies();
  store.set(COOKIE_NAME, await makeToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
}

export async function destroySession(): Promise<void> {
  const store = await cookies();
  store.delete(COOKIE_NAME);
}

export async function isAuthenticated(): Promise<boolean> {
  const store = await cookies();
  return verifyToken(store.get(COOKIE_NAME)?.value);
}

export async function isAuthenticatedFromCookieHeader(
  header: string | null
): Promise<boolean> {
  if (!header) return false;
  const match = header
    .split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${COOKIE_NAME}=`));
  if (!match) return false;
  return verifyToken(decodeURIComponent(match.slice(COOKIE_NAME.length + 1)));
}

export const SESSION_COOKIE_NAME = COOKIE_NAME;
