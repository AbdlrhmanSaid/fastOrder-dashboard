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

// التحقق من صحة التوكن (توقيع HS256 + صلاحية exp) لا من مجرد وجود الكوكي
const isTokenValid = async (token?: string) => {
  const secret = process.env.JWT_SECRET;
  if (!token || !secret) return false;

  const [headerPart, payloadPart, signaturePart] = token.split(".");
  if (!headerPart || !payloadPart || !signaturePart) return false;

  try {
    const header = decodeJsonSegment(headerPart);
    if (header?.alg !== "HS256") return false;

    const key = await crypto.subtle.importKey(
      "raw",
      encoder.encode(secret),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"],
    );

    const signatureValid = await crypto.subtle.verify(
      "HMAC",
      key,
      base64UrlToBytes(signaturePart),
      encoder.encode(`${headerPart}.${payloadPart}`),
    );
    if (!signatureValid) return false;

    const payload = decodeJsonSegment(payloadPart);
    if (typeof payload?.exp !== "number") return false;

    return payload.exp * 1000 > Date.now();
  } catch {
    return false;
  }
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
