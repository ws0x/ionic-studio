/**
 * Title Case for short English UI phrases ("The vision behind the work" → "The Vision Behind the Work").
 * - Only short phrases are converted: headings, eyebrows, buttons, labels, card titles.
 *   Full sentences (ending in a period/question mark) and long copy are left untouched.
 * - Small connector words stay lower-case unless they start the phrase.
 * - Acronyms, words with digits, e-mail/URLs and mixed-case brand words (WhatsApp, iPhone) are preserved.
 */
const MINOR = new Set([
  "a", "an", "the", "and", "but", "or", "nor", "for", "so", "yet", "of", "in", "on", "at", "to",
  "by", "up", "as", "via", "per", "vs", "off",
]);

const MAX_WORDS = 9;

function capWord(word: string, lowerMinor: boolean): string {
  // keep brand/mixed case (WhatsApp, iPhone), acronyms (MEP), tokens with digits or symbols
  if (/[0-9@/\\_]/.test(word)) return word;
  const letters = word.replace(/[^A-Za-z]/g, "");
  if (!letters) return word;
  if (letters.length > 1 && letters === letters.toUpperCase()) return word;
  if (/[a-z][A-Z]/.test(word)) return word;

  const m = word.match(/^([^A-Za-z]*)([A-Za-z][\s\S]*)$/);
  if (!m) return word;
  const [, lead, rest] = m;
  const bare = rest.replace(/[^A-Za-z']/g, "").toLowerCase();
  if (lowerMinor && MINOR.has(bare)) return lead + rest.toLowerCase();
  return lead + rest.charAt(0).toUpperCase() + rest.slice(1);
}

export function titleCaseEnglish(input: string): string {
  const s = input;
  if (!s || s.length > 90) return s;
  if (/[.!?]\s*$/.test(s.trim()) || /\.\s+[A-Za-z]/.test(s)) return s; // sentences / multi-sentence copy
  if (/[@]|https?:|www\./i.test(s)) return s;
  if (/[؀-ۿ]/.test(s)) return s; // Arabic present: leave alone
  const words = s.split(/(\s+)/);
  const real = words.filter((w) => w.trim());
  if (real.length > MAX_WORDS) return s;

  let idx = 0;
  let afterBreak = true; // first word, or word after ":" / "—"
  return words
    .map((w) => {
      if (!w.trim()) return w;
      const isFirst = idx === 0 || afterBreak;
      idx += 1;
      afterBreak = /[:—–]$/.test(w);
      // hyphenated compounds: capitalise each part ("End-to-end" → "End-to-End"), minor parts stay lower
      const parts = w.split("-");
      return parts
        .map((p, i) => capWord(p, !(isFirst && i === 0)))
        .join("-");
    })
    .join("");
}
