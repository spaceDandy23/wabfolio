import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs'
import { createCanvas } from '@napi-rs/canvas'

await mkdir('artifacts/resume', { recursive: true })
const pdf = await getDocument({ data: new Uint8Array(await readFile('public/khayla-jean-ignacio-resume.pdf')), useSystemFonts: true }).promise
if (pdf.numPages !== 2) throw new Error(`Expected two résumé pages, found ${pdf.numPages}`)
let text = ''
for (let i = 1; i <= pdf.numPages; i++) {
  const page = await pdf.getPage(i)
  const viewport = page.getViewport({ scale: 1.5 })
  const canvas = createCanvas(Math.ceil(viewport.width), Math.ceil(viewport.height))
  await page.render({ canvas, canvasContext: canvas.getContext('2d'), viewport }).promise
  await writeFile(`artifacts/resume/page-${i}.png`, canvas.toBuffer('image/png'))
  const content = await page.getTextContent()
  text += content.items.map(item => item.str ?? '').join(' ') + '\n'
}
for (const phrase of ['Khayla Jean Ignacio', 'i.khaylajean@gmail.com', 'ElevatIQ', 'Cum Laude', 'Film Development Council']) {
  if (!text.includes(phrase)) throw new Error(`Missing résumé content: ${phrase}`)
}
await writeFile('artifacts/resume/extracted.txt', text)
console.info('Verified two résumé pages, required content, and rendered both pages for visual inspection.')
