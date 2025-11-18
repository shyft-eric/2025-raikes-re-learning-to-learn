import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import matter from 'gray-matter'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const slidesDir = path.join(__dirname, '../slides')
const cleanSlidesDir = path.join(__dirname, '../slides-clean')

// Create clean slides directory
if (!fs.existsSync(cleanSlidesDir)) {
  fs.mkdirSync(cleanSlidesDir, { recursive: true })
}

// Process each MDX file
const files = fs.readdirSync(slidesDir).filter(f => f.endsWith('.mdx'))

files.forEach(file => {
  const fullPath = path.join(slidesDir, file)
  const content = fs.readFileSync(fullPath, 'utf8')
  const { content: mdxContent } = matter(content)

  // Write stripped content to clean directory
  fs.writeFileSync(path.join(cleanSlidesDir, file), mdxContent.trim())
})

console.log(`✓ Processed ${files.length} slide files (frontmatter stripped)`)
