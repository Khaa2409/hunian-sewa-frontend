const MONTHS_ID = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];

/** @param {any} amount */
export function formatRupiah(amount) {
  if (amount === null || amount === undefined) return "Rp 0";
  const num =
    typeof amount === "number"
      ? amount
      : Number(String(amount).replace(/[^\d]/g, ""));
  return `Rp ${(Number.isFinite(num) ? num : 0).toLocaleString("id-ID")}`;
}

/** @param {any} dateStr */
export function formatDateId(dateStr) {
  if (!dateStr) return "-";
  const clean = String(dateStr).slice(0, 10);
  if (/^\d{4}-\d{2}-\d{2}$/.test(clean)) {
    const [y, m, d] = clean.split("-").map(Number);
    if (m >= 1 && m <= 12) {
      return `${d} ${MONTHS_ID[m - 1]} ${y}`;
    }
  }
  return String(dateStr);
}