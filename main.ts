import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(inDir)[0];
const text = readFileSync(inDir + '/' + name, 'utf8');

function swapPairs(line: string): string {
  const chars = [...line];
  // Swap each adjacent pair; a trailing odd character stays put.
  for (let i = 0; i + 1 < chars.length; i += 2) {
    [chars[i], chars[i + 1]] = [chars[i + 1], chars[i]];
  }
  return chars.join('');
}

let answer = text.replace(/[^\n]+/g, swapPairs);
if (answer !== '' && !answer.endsWith('\n')) answer += '\n';
writeFileSync(outDir + '/' + name.replace(/\.in$/, '.out'), answer);
