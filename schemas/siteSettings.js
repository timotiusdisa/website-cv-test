import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',

  fields: [
    // ── About Section ───────────────────────────────
    defineField({
      name: 'aboutTitle',
      title: 'About — Title',
      type: 'string',
      description: 'Judul besar di about section (kiri). Gunakan \\n untuk baris baru.',
      initialValue: 'A designer who thinks like a researcher.',
    }),
    defineField({
      name: 'aboutParagraph1',
      title: 'About — Paragraph 1',
      type: 'text',
      rows: 4,
      description: 'Paragraf pertama di kolom kanan.',
      initialValue: "I'm Timotius Disa, a UI/UX Designer & Digital Experience Strategist with 3+ years of experience designing digital products at enterprise scale. I've worked across multiple business units, leading the full design process from early discovery and user research to prototyping, usability testing, and developer handoff.",
    }),
    defineField({
      name: 'aboutParagraph2',
      title: 'About — Paragraph 2',
      type: 'text',
      rows: 4,
      description: 'Paragraf kedua di kolom kanan.',
      initialValue: "Before a single pixel is placed, I make sure the design is grounded in real user research: interviews, usability tests, and actual data. I've also built a UI/UX audit framework that fellow designers have picked up to run consistent product evaluations across multiple projects.",
    }),
  ],

  preview: {
    select: { title: 'aboutTitle' },
    prepare() {
      return { title: 'Site Settings' }
    },
  },
})
