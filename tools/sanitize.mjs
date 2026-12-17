// Removes personal data from a probe report. Text is hidden unless it is known to be safe.

const SENSITIVE = /GPS|LOCATION|DESTINATION|POI|PAIRING|PASSWORD|CERTIFICATE|BLEID|MDK|VTS|SPIN|coordinat|latitude|longitude|^lat$|^lon$|^lng$|phone|email|address|plate|user|owner|token|challenge|vin$|^id$/i;
const SAFE_TEXT = /^(modelName|year|engine|generation|body|model|unit)$/;

function hide(value, key, sensitive) {
  if (value === null || typeof value === 'boolean') return value;
  if (typeof value === 'number') return sensitive ? '<number>' : value;
  if (/^\d{4}-\d{2}-\d{2}/.test(value)) return value.replace(/\d/g, '0'); // Keeps only the format
  if (sensitive) return `<text, ${value.length} characters>`;
  if (SAFE_TEXT.test(key)) return value;
  if (/^[A-Z][A-Z_]*[A-Z0-9]$/.test(value) && value.length !== 17) return value; // Status words
  return `<text, ${value.length} characters>`;
}

export function sanitize(value, key = '', sensitive = false) {
  if (value === undefined) return undefined;
  const next = sensitive || SENSITIVE.test(key);
  if (Array.isArray(value)) {
    const shown = value.length > 2 && typeof value[0] === 'object' ? value.slice(0, 2) : value;
    const items = shown.map(item => sanitize(item, key, next));
    return shown.length < value.length ? [...items, `<${value.length - shown.length} more>`] : items;
  }
  if (value && typeof value === 'object') {
    // Field names are safe to show, but a status inside a private field must stay readable
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [
      k, k === 'key' || k === 'name' ? (/^[A-Z][A-Z0-9_]*$/.test(v) && v.length !== 17 ? v : hide(v, k, next)) : sanitize(v, k, k === 'status' ? false : next)
    ]));
  }
  return hide(value, key, next);
}
