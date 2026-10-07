// Typographer's quotes. Copy in the data files is typed with straight quotes
// (easier to edit, and safe inside TypeScript strings); this sets them properly
// on the way to the page: ’ for apostrophes, “ ” and ‘ ’ for quotations.
export function typo(text: string): string {
  return text
    .replace(/(^|[\s(\[—–-])"/g, '$1“')
    .replace(/"/g, '”')
    .replace(/(^|[\s(\[—–-])'/g, '$1‘')
    .replace(/'/g, '’')
}
