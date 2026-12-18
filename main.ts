// Revision after length check: 143/280 confirmed, kept as written.
// Entry: the umbrella's excuse for vanishing in the rain,
// in the umbrella's own voice, cap 280 characters.
// The umbrella does not apologize; it resigns, which is the
// twist that separates it from lost-in-a-taxi defaults.
// Three years of wet socks and broken ribs is the service
// record, with numbers that make the grievance concrete.
// Left in 2 taxis admits the vanishing while blaming the
// owner, so the umbrella sounds wronged, not careless.
// Retiring to the lost-and-found is the closing image, and
// "finally dry" is the punchline an umbrella would envy.
// Eight candidates were pairwise-judged in candidates.md; the
// wind-fear and puddle versions lost on voice.
// Title is the line itself, matching the board hook pattern.
// Length is guarded in code; output to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "I didn't vanish — after 3 years of your wet socks, broken ribs, and being left in 2 taxis, I retired to the lost-and-found and I'm finally dry.";
const CAP = 280;

if ([...text].length > CAP) {
  throw new Error(`entry too long: ${[...text].length}/${CAP}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP} ${text}`);
