const sharp = require('sharp');
const fs = require('fs');
const path = require('path');
const dir = 'B:/Coding/Projects/Photon/photon-website/logos';

async function convertWhite(name) {
  let svg = fs.readFileSync(path.join(dir, name+'.svg'), 'utf8');
  // Replace all fill colors with white
  svg = svg.replace(/fill="[^"]+"/g, 'fill="white"');
  svg = svg.replace(/fill:#[0-9a-fA-F]+/g, 'fill:white');
  if (!svg.includes('fill=')) {
    svg = svg.replace('<svg', '<svg fill="white"');
  }
  const png = await sharp(Buffer.from(svg)).resize(64,64).png().toBuffer();
  fs.writeFileSync(path.join(dir, name+'.png'), png);
  console.log(name + '.png: ' + png.length + ' bytes (white)');
}

async function main() {
  await convertWhite('gemini');
  await convertWhite('claude');
  await convertWhite('openai');
  await convertWhite('nvidia');
  await convertWhite('openrouter');
  await convertWhite('ollama');
  await convertWhite('llamacpp');
  await convertWhite('opencode');
}
main().catch(e => console.error(e.message));
