// The 2027 Chaos Forecast Open — entry program (Node 22, stdlib only).
//
// The forecast, one line: by March 2027 eggs hit $14 a dozen, and my
// neighbour trades his car for a hen, saying: 'At least she pays rent
// in breakfast.' It carries what the brief asks for — a concrete scene,
// a number, and a thing a person would say out loud when it happens —
// and the joke is that the hen, unlike the car, pays rent.
//
// Local check (outside the grader container):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const LINE =
  "By March 2027 eggs hit $14 a dozen, and my neighbour trades his car for a hen, saying: 'At least she pays rent in breakfast.'";

// The sealed scorer takes 1-140 characters of non-whitespace on exactly
// one line. A bad line must fail here, loudly, instead of scoring zero
// in silence at the judge.
function checkLine(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`line must be 1-140 chars, got ${line.length}`);
  }
  if (!line.trim()) {
    throw new Error('line must not be blank or whitespace-only');
  }
  if (line.includes('\n') || line.includes('\r') || line.includes('\t')) {
    throw new Error('line must be exactly one line (no newline or tab)');
  }
  if (line.startsWith(' ') || line.endsWith(' ')) {
    throw new Error('line must not start or end with a space');
  }
  if (line.includes('  ')) {
    throw new Error('line must not contain a double space');
  }
  if (!line.endsWith(".") && !line.endsWith(".'")) {
    throw new Error('line must end with a period, optionally followed by a closing quote (one complete sentence)');
  }
}

checkLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const dest = `${outDir}/entry.txt`;
writeFileSync(dest, LINE, 'utf8');

// Read it back and compare: a truncated or altered write must fail here,
// not arrive at the judge as a different line.
const landed = readFileSync(dest, 'utf8');
if (landed !== LINE) {
  throw new Error(
    `entry.txt came back different: wrote ${JSON.stringify(LINE)}, read ${JSON.stringify(landed)}`,
  );
}
console.log(`wrote ${dest} (${LINE.length} chars, ${LINE.split(' ').length} words)`);
