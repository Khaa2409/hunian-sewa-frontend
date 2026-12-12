import { navigate } from "svelte5-router";

/**
 * Satu pintu navigasi History API untuk seluruh aplikasi.
 * Hash lama (#/path) tetap diterima agar tautan lama tidak memuat ulang halaman.
 *
 * @param {string} path
 * @param {{ replace?: boolean, state?: Record<string, unknown>, preserveScroll?: boolean }} [options]
 * @returns {boolean}
 */
export function go(path, options = {}) {
  if (typeof path !== "string" || !path) return false;

  const target = path.startsWith("#") ? path.slice(1) : path;
  if (!target.startsWith("/")) return false;

  navigate(target, options);
  return true;
}

/**
 * Pindahkan URL hash lama (#/path?query) ke pathname sebelum router aktif.
 * Dipakai untuk balikan Midtrans dan tautan lama yang masih memakai hash.
 * @returns {boolean}
 */
export function adoptLegacyHashUrl() {
  if (typeof window === "undefined") return false;

  const hash = window.location.hash || "";
  if (!hash.startsWith("#/")) return false;

  const [legacyPath, legacyQuery = ""] = hash.slice(1).split("?");
  const params = new URLSearchParams(window.location.search);
  new URLSearchParams(legacyQuery).forEach((value, key) => {
    params.set(key, value);
  });

  const query = params.toString();
  navigate(`${legacyPath}${query ? `?${query}` : ""}`, { replace: true });
  return true;
}