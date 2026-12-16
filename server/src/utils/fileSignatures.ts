/**
 * Binary magic-byte signature verification for uploaded media files.
 * Never trusts client-supplied Content-Type headers or file extensions alone.
 */

export type SafeRasterMime = 'image/jpeg' | 'image/png' | 'image/webp' | 'image/gif';
export type SafeVideoMime = 'video/mp4' | 'video/quicktime' | 'video/webm' | 'video/ogg';
export type SafeMediaMime = SafeRasterMime | SafeVideoMime;

/**
 * Inspect the leading bytes of a Buffer and return the verified raster image MIME type,
 * or null if the payload is not a genuine JPEG, PNG, WEBP, or GIF binary (blocks SVG/HTML/XML).
 */
export function detectSafeImageMime(buf: Buffer, allowGif = true): SafeRasterMime | null {
  if (!buf || buf.length < 12) return null;

  // Reject any leading XML/HTML/SVG markup disguised with fake headers
  const headText = buf.subarray(0, Math.min(buf.length, 64)).toString('utf8').trimStart().toLowerCase();
  if (headText.startsWith('<svg') || headText.startsWith('<?xml') || headText.startsWith('<!doctype') || headText.startsWith('<html') || headText.startsWith('<script')) {
    return null;
  }

  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return 'image/jpeg';
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    return 'image/png';
  }

  // WEBP: "RIFF" .... "WEBP"
  if (
    buf[0] === 0x52 &&
    buf[1] === 0x49 &&
    buf[2] === 0x46 &&
    buf[3] === 0x46 &&
    buf[8] === 0x57 &&
    buf[9] === 0x45 &&
    buf[10] === 0x42 &&
    buf[11] === 0x50
  ) {
    return 'image/webp';
  }

  // GIF: "GIF87a" or "GIF89a"
  if (
    allowGif &&
    buf[0] === 0x47 &&
    buf[1] === 0x49 &&
    buf[2] === 0x46 &&
    buf[3] === 0x38 &&
    (buf[4] === 0x37 || buf[4] === 0x39) &&
    buf[5] === 0x61
  ) {
    return 'image/gif';
  }

  return null;
}

/**
 * Inspect the leading bytes of a Buffer and return a verified safe video MIME type,
 * or null if the payload is not a genuine MP4, MOV, WebM, or OGG binary.
 */
export function detectSafeVideoMime(buf: Buffer): SafeVideoMime | null {
  if (!buf || buf.length < 12) return null;

  // ISO Base Media File Format (MP4 / QuickTime MOV): "ftyp" at byte offset 4
  if (buf[4] === 0x66 && buf[5] === 0x74 && buf[6] === 0x79 && buf[7] === 0x70) {
    const brand = buf.subarray(8, 12).toString('ascii');
    if (brand === 'qt  ') {
      return 'video/quicktime';
    }
    return 'video/mp4';
  }

  // WebM / Matroska EBML header: 1A 45 DF A3
  if (buf[0] === 0x1a && buf[1] === 0x45 && buf[2] === 0xdf && buf[3] === 0xa3) {
    return 'video/webm';
  }

  // OGG container: "OggS"
  if (buf[0] === 0x4f && buf[1] === 0x67 && buf[2] === 0x67 && buf[3] === 0x53) {
    return 'video/ogg';
  }

  return null;
}

/**
 * Detect either a verified safe raster image or safe video from raw bytes.
 */
export function detectSafeMediaMime(buf: Buffer): SafeMediaMime | null {
  return detectSafeImageMime(buf, true) || detectSafeVideoMime(buf);
}

/**
 * Strip path traversal, directory separators, null bytes, and unsafe characters from uploaded filenames.
 */
export function sanitizeFilename(rawName: unknown, fallback = 'upload.bin'): string {
  if (typeof rawName !== 'string') return fallback;
  const base = rawName.replace(/[\0\r\n]/g, '').replace(/^.*[\\/]/, '').trim();
  const safe = base.replace(/[^a-zA-Z0-9._-]/g, '_').replace(/^\.+/, '');
  if (!safe || safe.length > 180) return fallback;
  return safe;
}

const DEFAULT_MAX_DATA_URL_BYTES = 10 * 1024 * 1024;

/**
 * Validate an image reference that may be an internal path (/api/*, /assets/*),
 * an http(s):// URL, or a base64 raster data URL (verified by binary magic bytes).
 * Rejects javascript:, data:text/html, data:image/svg+xml, data:video/*, and spoofed binaries.
 */
export function isSafeImageOrDataUrl(
  val: unknown,
  maxBinaryBytes: number = DEFAULT_MAX_DATA_URL_BYTES
): boolean {
  if (val === undefined || val === null || val === '') return true;
  if (typeof val !== 'string') return false;
  const trimmed = val.trim();
  if (!trimmed) return true;

  // Reject path traversal and protocol-relative URLs
  if (/^\/(api|assets)\//i.test(trimmed) && !trimmed.startsWith('//') && !trimmed.includes('..')) {
    return true;
  }
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed.length <= 2048;
  }

  // Base64 raster image data URL — verify size BEFORE decoding and inspect actual binary signature
  const maxEncodedChars = Math.ceil((maxBinaryBytes * 4) / 3) + 128;
  if (trimmed.length > maxEncodedChars) return false;
  const match = /^data:image\/(jpeg|jpg|png|webp|gif);base64,([A-Za-z0-9+/=\s]+)$/i.exec(trimmed);
  if (!match) return false;

  const buf = Buffer.from(match[2], 'base64');
  if (buf.length === 0 || buf.length > maxBinaryBytes) return false;
  return detectSafeImageMime(buf, true) !== null;
}
