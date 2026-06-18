export function slugifySkinName(name: string) {
  return name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/★/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase();
}

export function normalizeSkinName(name: string) {
  return name
    .replace(/★/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}
