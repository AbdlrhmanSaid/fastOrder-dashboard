// proxy.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const encoder = new TextEncoder();
const decoder = new TextDecoder();

const base64UrlToBytes = (value: string) => {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized.padEnd(
    normalized.length + ((4 - (normalized.length % 4)) % 4),
    "=",
  );
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
};

const decodeJsonSegment = (segment: string) =>
  JSON.parse(decoder.decode(base64UrlToBytes(segment)));

const hasValidJwtStructureAndExp = (token: string) => {
  const [headerPart, payloadPart, signaturePart] = token.split(".");
  if (!headerPart || !payloadPart || !signaturePart) return false;

  try {
    const header = decodeJsonSegment(headerPart);
    if (header?.alg !== "HS256") return false;

    const payload = decodeJsonSegment(payloadPart);
    if (typeof payload?.exp !== "number") return false;

    return payload.exp * 1000 > Date.now();
  } catch {
    return false;
  }
};

const verifyWithLocalSecret = async (token: string, secret: string) => {
  const [headerPart, payloadPart, signaturePart] = token.split(".");
  try {
    const key = await crypto.subtle.importKey(
      "raw",
      encoder.encode(secret),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"],
    );

    return await crypto.subtle.verify(
      "HMAC",
      key,
      base64UrlToBytes(signaturePart),
      encoder.encode(`${headerPart}.${payloadPart}`),
    );
  } catch {
    return false;
  }
};

// التحقق من صلاحية التوكن عبر الباك إند لأن JWT_SECRET يخص السيرفر وليس الداشبورد
const isTokenValid = async (token?: string) => {
  if (!token || !hasValidJwtStructureAndExp(token)) return false;

  const apiUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");
  if (apiUrl) {
    try {
      const headers = { Authorization: `Bearer ${token}` };
      let res = await fetch(`${apiUrl}/auth/verify`, {
        headers,
        cache: "no-store",
        signal: AbortSignal.timeout(5000),
      });

      if (res.status === 404) {
        res = await fetch(`${apiUrl}/orders`, {
          headers,
          cache: "no-store",
          signal: AbortSignal.timeout(5000),
        });
      }

      if (res.ok) return true;
      if (res.status === 400 || res.status === 401 || res.status === 403) {
        return false;
      }
    } catch {
      return false;
    }
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) return false;
  return verifyWithLocalSecret(token, secret);
};

export async function proxy(request: NextRequest) {
  const token = request.cookies.get("auth-token")?.value;
  const { pathname } = request.nextUrl;
  const isLoginPage = pathname.startsWith("/login");
  const isValid = await isTokenValid(token);

  if (isValid && isLoginPage) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  if (!isValid && !isLoginPage) {
    const response = NextResponse.redirect(new URL("/login", request.url));
    if (token) response.cookies.delete("auth-token");
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|icon.svg).*)"],
};
