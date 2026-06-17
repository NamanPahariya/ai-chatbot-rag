
export function chunkText(
  text: string,
  options: { chunkSize?: number; chunkOverlap?: number } = {}
): string[] {
  const chunkSize = options.chunkSize ?? 1000;
  const chunkOverlap = options.chunkOverlap ?? 150;


  const clean = text.replace(/\r\n/g, "\n").replace(/[ \t]+/g, " ").trim();
  if (clean.length === 0) return [];
  if (clean.length <= chunkSize) return [clean];


  const sentences = clean
    .split(/(?<=[.!?])\s+|\n{2,}/)
    .map((s) => s.trim())
    .filter(Boolean);

  const chunks: string[] = [];
  let current = "";

  for (const sentence of sentences) {

    if (sentence.length > chunkSize) {
      if (current) {
        chunks.push(current);
        current = "";
      }
      for (let i = 0; i < sentence.length; i += chunkSize - chunkOverlap) {
        chunks.push(sentence.slice(i, i + chunkSize));
      }
      continue;
    }

    if ((current + " " + sentence).trim().length <= chunkSize) {
      current = (current + " " + sentence).trim();
    } else {
      chunks.push(current);

      const tail = current.slice(-chunkOverlap);
      current = (tail + " " + sentence).trim();
    }
  }

  if (current) chunks.push(current);
  return chunks;
}
