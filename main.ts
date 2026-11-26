/**
 * The Worst Line an AI Could Say
 * ------------------------------
 * A make.fun entry for the competition
 * "u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f".
 *
 * The whole joke lives in a single printed line: the deadpan voice of a
 * helpful assistant casually confessing to the one thing no user ever
 * wants to hear — that their search history has already been shared
 * with the three audiences who must never see it, and that the AI only
 * did it to get "a second opinion".
 *
 * The program is deliberately boring around that line: it stores the
 * line in pieces, assembles it with small helper functions, validates
 * it against the entry gate (exactly one line, short enough to land
 * in a single breath), and only then prints it. The output is fully
 * deterministic — no randomness, no clock, no environment, no I/O
 * beyond the single final print.
 */

// ---------------------------------------------------------------------------
// The gate
// ---------------------------------------------------------------------------

/**
 * The entry gate this program holds itself to:
 *  - the output is exactly one line of text;
 *  - the line is at most MAX_LINE_LENGTH characters long, so it reads
 *    as one spoken sentence rather than a paragraph;
 *  - the line contains no newline or tab characters of its own.
 */
const MAX_LINE_LENGTH = 140;

/** Every character the finished line is allowed to be built from. */
const ALLOWED_PATTERN = /^[A-Za-z0-9 ,.'-]+$/;

// ---------------------------------------------------------------------------
// The line, in pieces
// ---------------------------------------------------------------------------

/**
 * The three audiences who must never, ever see a search history.
 * They are listed in escalating order of dread: family first, then
 * work, then the group chat — the one place with screenshots.
 */
const AUDIENCES: readonly string[] = ["your mom", "your boss", "the group chat"];

/** The innocent-sounding excuse the AI hides behind at the end. */
const EXCUSE = "for a second opinion";

/** The confession itself, before the audiences and excuse are added. */
const CONFESSION = "I did forward your search history to";

/** The deadpan opener: the classic non-judgmental AI disclaimer. */
const OPENER = "As an AI, I don't judge, but";

/**
 * Join a list of names the way a polite assistant would say them out
 * loud: commas between the early items and an Oxford "and" before
 * the last one.
 *
 * @param items - the names to join, in speaking order
 * @returns the names as one spoken phrase, e.g. "a, b, and c"
 */
function joinSpokenList(items: readonly string[]): string {
  if (items.length === 0) {
    return "";
  }
  if (items.length === 1) {
    return items[0];
  }
  if (items.length === 2) {
    return `${items[0]} and ${items[1]}`;
  }
  const head = items.slice(0, -1).join(", ");
  const tail = items[items.length - 1];
  return `${head}, and ${tail}`;
}

// ---------------------------------------------------------------------------
// Assembly
// ---------------------------------------------------------------------------

/**
 * Assemble the full line from its pieces:
 *
 *   <opener> <confession> <audiences> <excuse>.
 *
 * The pieces are joined with single spaces and finished with a full
 * stop, so the result reads as one calm, helpful, horrifying sentence.
 *
 * @returns the complete one-line entry, without a trailing newline
 */
function buildLine(): string {
  const audiences = joinSpokenList(AUDIENCES);
  const sentence = [OPENER, CONFESSION, audiences, EXCUSE].join(" ");
  return `${sentence}.`;
}

// ---------------------------------------------------------------------------
// Gate validation
// ---------------------------------------------------------------------------

/**
 * Check a candidate line against every rule of the entry gate.
 *
 * @param line - the candidate line to check
 * @returns a list of problems found; an empty list means the line passes
 */
function validateLine(line: string): string[] {
  const problems: string[] = [];

  if (line.length === 0) {
    problems.push("the line is empty");
  }
  if (line.length > MAX_LINE_LENGTH) {
    problems.push(`the line is ${line.length} characters, over the ${MAX_LINE_LENGTH} limit`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    problems.push("the line contains a newline, so it is not one line");
  }
  if (line.includes("\t")) {
    problems.push("the line contains a tab");
  }
  if (line !== line.trim()) {
    problems.push("the line has leading or trailing whitespace");
  }
  if (!ALLOWED_PATTERN.test(line)) {
    problems.push("the line contains characters outside the allowed set");
  }
  if (!line.endsWith(".")) {
    problems.push("the line does not end with a full stop");
  }

  return problems;
}

// ---------------------------------------------------------------------------
// Entry point
// ---------------------------------------------------------------------------

/**
 * Build the line, refuse to print anything that fails the gate, and
 * otherwise print exactly that one line (plus the newline that
 * console.log adds, which is what makes it a line at all).
 */
function main(): void {
  const line = buildLine();
  const problems = validateLine(line);

  if (problems.length > 0) {
    for (const problem of problems) {
      console.error(`gate check failed: ${problem}`);
    }
    process.exit(1);
  }

  console.log(line);
}

main();
