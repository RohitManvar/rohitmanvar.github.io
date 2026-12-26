/** Straight quotes in the data files become curly ones on the page. */
export function curly(text: string) {
  return text.replace(/(^|\s)'/g, "$1‘").replace(/'/g, "’");
}

/** "2025-07-07" -> "Jul 7, 2025", independent of the build machine's time zone. */
export function shortDate(iso: string) {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  const month = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ")[m - 1];
  return `${month} ${d}, ${y}`;
}
