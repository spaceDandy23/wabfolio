import { createCanvas, loadImage } from '@napi-rs/canvas'
import { readFile, writeFile } from 'node:fs/promises'

const canvas = createCanvas(1200, 630)
const artwork = await loadImage(await readFile('public/social-card.svg'))
canvas.getContext('2d').drawImage(artwork, 0, 0)
await writeFile('public/social-card.png', canvas.toBuffer('image/png'))
console.info('Generated the local Open Graph image.')
