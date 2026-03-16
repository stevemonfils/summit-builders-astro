// ============================================
// SANITY SCHEMAS
// Each export defines a content type that appears
// in the Sanity Studio editing interface.
// Think of each one as a "Custom Post Type" in WordPress.
// ============================================

export const siteSettings = {
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    { name: 'name', title: 'Company Name', type: 'string' },
    { name: 'tagline', title: 'Tagline', type: 'string' },
    { name: 'description', title: 'SEO Description', type: 'text', rows: 3 },
    { name: 'phone', title: 'Phone', type: 'string' },
    { name: 'email', title: 'Email', type: 'string' },
    { name: 'address', title: 'Address', type: 'string' },
    { name: 'logo', title: 'Logo', type: 'image' }
  ]
};

export const service = {
  name: 'service',
  title: 'Services',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'icon', title: 'Icon (emoji)', type: 'string' },
    { name: 'description', title: 'Description', type: 'text', rows: 3 },
    {
      name: 'image',
      title: 'Image',
      type: 'image',
      options: { hotspot: true }
    },
    {
      name: 'features',
      title: 'Features',
      type: 'array',
      of: [{ type: 'string' }]
    },
    { name: 'order', title: 'Display Order', type: 'number' }
  ],
  orderings: [
    { title: 'Display Order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }
  ]
};

export const project = {
  name: 'project',
  title: 'Projects',
  type: 'document',
  fields: [
    { name: 'title', title: 'Project Title', type: 'string', validation: (Rule) => Rule.required() },
    {
      name: 'slug',
      title: 'URL Slug',
      type: 'slug',
      options: { source: 'title' },
      validation: (Rule) => Rule.required()
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'New Construction', value: 'New Construction' },
          { title: 'Renovation', value: 'Renovation' },
          { title: 'Addition', value: 'Addition' },
          { title: 'Commercial Buildout', value: 'Commercial Buildout' }
        ]
      }
    },
    { name: 'location', title: 'Location', type: 'string' },
    { name: 'year', title: 'Year Completed', type: 'string' },
    { name: 'summary', title: 'Summary', type: 'text', rows: 3 },
    {
      name: 'mainImage',
      title: 'Main Image',
      type: 'image',
      options: { hotspot: true },
      fields: [
        { name: 'alt', title: 'Alt Text', type: 'string' }
      ]
    },
    { name: 'featured', title: 'Featured on Homepage?', type: 'boolean', initialValue: false },
    {
      name: 'body',
      title: 'Project Details',
      type: 'array',
      of: [
        { type: 'block' },
        { type: 'image', options: { hotspot: true } }
      ]
    }
  ],
  preview: {
    select: { title: 'title', subtitle: 'location', media: 'mainImage' }
  }
};

export const testimonial = {
  name: 'testimonial',
  title: 'Testimonials',
  type: 'document',
  fields: [
    { name: 'name', title: 'Client Name', type: 'string' },
    { name: 'project', title: 'Project', type: 'string' },
    { name: 'quote', title: 'Quote', type: 'text', rows: 4 }
  ]
};

export const teamMember = {
  name: 'teamMember',
  title: 'Team Members',
  type: 'document',
  fields: [
    { name: 'name', title: 'Name', type: 'string' },
    { name: 'role', title: 'Role/Title', type: 'string' },
    { name: 'bio', title: 'Bio', type: 'text', rows: 3 },
    {
      name: 'photo',
      title: 'Photo',
      type: 'image',
      options: { hotspot: true }
    },
    { name: 'order', title: 'Display Order', type: 'number' }
  ]
};

// Export all schemas as an array for Sanity config
export const schemaTypes = [siteSettings, service, project, testimonial, teamMember];
