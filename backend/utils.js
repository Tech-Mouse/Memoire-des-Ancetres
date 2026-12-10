export function toUpperCaseFirstLetter(str) {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}