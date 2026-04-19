const processStep = {
  name: 'processStep',
  title: 'Process Step',
  type: 'object',
  fields: [
    {
      name: 'step',
      title: 'Step Name',
      type: 'string',
      description: 'e.g. Research & Discovery, Wireframing, Prototyping, Final Design',
    },
    {
      name: 'content',
      title: 'Content',
      type: 'text',
      rows: 4,
    },
    {
      name: 'image',
      title: 'Image',
      type: 'image',
      options: { hotspot: true },
    },
  ],
}

export default {
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'UX Research', value: 'UX Research' },
          { title: 'UI Design',   value: 'UI Design'   },
          { title: 'Mobile',      value: 'Mobile'      },
          { title: 'Web',         value: 'Web'         },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'thumbnail',
      title: 'Thumbnail',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'shortDesc',
      title: 'Short Description',
      type: 'text',
      rows: 3,
      description: 'Deskripsi singkat yang tampil di card portfolio',
    },
    {
      name: 'role',
      title: 'Your Role',
      type: 'string',
    },
    {
      name: 'timeline',
      title: 'Timeline',
      type: 'string',
      description: 'e.g. Jan – Apr 2024',
    },
    {
      name: 'tools',
      title: 'Tools Used',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'e.g. Figma, Maze, FigJam',
    },
    {
      name: 'problem',
      title: 'Problem Statement',
      type: 'text',
      rows: 5,
    },
    {
      name: 'process',
      title: 'Design Process',
      type: 'array',
      of: [processStep],
    },
    {
      name: 'results',
      title: 'Results & Outcomes',
      type: 'text',
      rows: 4,
    },
    {
      name: 'featured',
      title: 'Featured on Homepage',
      type: 'boolean',
      initialValue: false,
    },
    {
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Urutan tampil (1 = paling atas)',
    },
  ],
  preview: {
    select: {
      title:    'title',
      category: 'category',
      media:    'thumbnail',
    },
    prepare({ title, category, media }) {
      return {
        title,
        subtitle: category,
        media,
      }
    },
  },
}
