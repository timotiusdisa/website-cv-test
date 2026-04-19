import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'

export const client = createClient({
  projectId: 'y9cicmxs',
  dataset:   'production',
  apiVersion: '2024-01-01',
  useCdn: true,
})

// Image URL helper
const builder = imageUrlBuilder(client)
export function urlFor(source) {
  return builder.image(source)
}

// ─── GROQ Queries ─────────────────────────────────

const PROJECT_FIELDS = `
  _id,
  title,
  "slug": slug.current,
  category,
  "thumbnail": thumbnail.asset->url,
  shortDesc,
  role,
  timeline,
  tools,
  problem,
  process[] {
    step,
    content,
    "image": image.asset->url
  },
  results,
  featured,
  order
`

// Semua projects, urut by order
export async function getAllProjects() {
  return client.fetch(
    `*[_type == "project"] | order(order asc) { ${PROJECT_FIELDS} }`
  )
}

// Featured projects untuk homepage
export async function getFeaturedProjects() {
  return client.fetch(
    `*[_type == "project" && featured == true] | order(order asc) { ${PROJECT_FIELDS} }`
  )
}

// Single project by slug
export async function getProjectBySlug(slug) {
  return client.fetch(
    `*[_type == "project" && slug.current == $slug][0] { ${PROJECT_FIELDS} }`,
    { slug }
  )
}

// Site settings (singleton)
export async function getSiteSettings() {
  return client.fetch(
    `*[_type == "siteSettings" && _id == "siteSettings"][0] {
      aboutTitle,
      aboutParagraph1,
      aboutParagraph2
    }`
  )
}
