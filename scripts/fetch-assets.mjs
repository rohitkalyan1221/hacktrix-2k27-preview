import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const ASSETS = [
  {
    dest: 'public/assets/clustrix-logo.png',
    url: 'https://hacktrix.vercel.app/assets/aistudio/Your_paragraph_text_20261222_132947_0000_97fd1493.png',
  },
  {
    dest: 'public/assets/spec-logo.jpg',
    url: 'https://hacktrix.vercel.app/assets/aistudio/IMG-20261222-WA0010_f8114890.jpg',
  },
]

mkdirSync('public/assets', { recursive: true })

for (const asset of ASSETS) {
  const target = join(process.cwd(), asset.dest)
  if (existsSync(target)) {
    console.log(`[assets] keeping local ${asset.dest}`)
    continue
  }
  console.log(`[assets] fetching ${asset.dest}`)
  const res = await fetch(asset.url)
  if (!res.ok) {
    throw new Error(`Failed to fetch ${asset.url}: ${res.status}`)
  }
  const buf = Buffer.from(await res.arrayBuffer())
  writeFileSync(target, buf)
  console.log(`[assets] saved ${asset.dest} (${buf.length} bytes)`)
}
