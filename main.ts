import * as fs from 'node:fs';
const srcDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const dstDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const [entryName] = fs.readdirSync(srcDir);
const rawText = fs.readFileSync(`${srcDir}/${entryName}`, 'utf8');
const swapLine = (line: string): string => {
  const glyphs = Array.from(line);
  for (let pos = 0; pos + 1 < glyphs.length; pos += 2) {
    const held = glyphs[pos]; glyphs[pos] = glyphs[pos + 1]; glyphs[pos + 1] = held;
  } return glyphs.join('');
};
let swappedText = rawText.replace(/[^\n]+/g, (line) => swapLine(line));
if (swappedText && !swappedText.endsWith('\n')) swappedText += '\n';
fs.writeFileSync(`${dstDir}/${entryName.replace(/\.in$/, '.out')}`, swappedText);
