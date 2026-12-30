import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const name = readdirSync('/input')[0];
const text = readFileSync('/input/' + name, 'utf8');

function swapPairs(line: string): string {
  const chars = [...line];
  for (let i = 0; i + 1 < chars.length; i += 2) {
    const tmp = chars[i];
    chars[i] = chars[i + 1];
    chars[i + 1] = tmp;
  }
  return chars.join('');
}

let answer = text.replace(/[^\n]+/g, swapPairs);
if (answer !== '' && !answer.endsWith('\n')) answer += '\n';
writeFileSync('/output/' + name.replace(/\.in$/, '.out'), answer);
