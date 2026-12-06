// src/components/common/csv.js
export default function safeCsv(value) {
  const text = String(value ?? "");
  const safe = typeof value !== "number" && (/^\s*[=+@-]/.test(text) || /^[\t\r\n]/.test(text)) ? "'" + text : text;
  return safe.replaceAll('"', '""').replace(/[\r\n]+/g, " ");
}
