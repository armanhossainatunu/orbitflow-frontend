export interface JwtSessionPayload {
  userId?: string;
  email?: string;
  name?: string;
  role?: string;
  orgRole?: string;
  exp?: number;
}

function base64UrlToUint8Array(input: string): Uint8Array {
  const padded = input.replace(/-/g, "+").replace(/_/g, "/");
  const padLength = (4 - (padded.length % 4)) % 4;
  const base64 = padded + "=".repeat(padLength);
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function decodeBase64UrlJson<T>(segment: string): T | null {
  try {
    const bytes = base64UrlToUint8Array(segment);
    const json = new TextDecoder().decode(bytes);
    return JSON.parse(json) as T;
  } catch {
    return null;
  }
}

export async function verifySessionJwt(
  token: string | undefined,
  secret: string | undefined,
): Promise<JwtSessionPayload | null> {
  if (!token) return null;

  const parts = token.split(".");
  if (parts.length !== 3) return null;

  const [headerSeg, payloadSeg, signatureSeg] = parts;
  if (!headerSeg || !payloadSeg || !signatureSeg) return null;

  const header = decodeBase64UrlJson<{ alg?: string }>(headerSeg);
  const payload = decodeBase64UrlJson<JwtSessionPayload>(payloadSeg);
  if (!header || !payload) return null;

  if (typeof payload.exp === "number" && payload.exp * 1000 <= Date.now()) {
    return null;
  }

  if (!secret || secret.trim().length === 0) {
    return payload;
  }

  if (header.alg !== "HS256") {
    return null;
  }

  try {
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
      "raw",
      encoder.encode(secret),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"],
    );
    const data = encoder.encode(`${headerSeg}.${payloadSeg}`);
    const signature = base64UrlToUint8Array(signatureSeg);
    const isValid = await crypto.subtle.verify(
      "HMAC",
      key,
      signature.buffer as ArrayBuffer,
      data,
    );
    return isValid ? payload : null;
  } catch {
    return null;
  }
}
