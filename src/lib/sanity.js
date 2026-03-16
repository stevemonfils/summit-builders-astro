import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

export const sanityClient = createClient({
  projectId: import.meta.env.SANITY_PROJECT_ID || 'l5k7a1q4',
  dataset: import.meta.env.SANITY_DATASET || 'production',
  token: import.meta.env.SANITY_TOKEN || '',
  useCdn: true,
  apiVersion: '2024-01-01'
});

// Helper to build image URLs from Sanity image objects
const builder = imageUrlBuilder(sanityClient);
export function urlFor(source) {
  return builder.image(source);
}

// ============================================
// QUERY FUNCTIONS
// These fetch content from Sanity for each page.
// GROQ is Sanity's query language — reads like English.
// ============================================

export async function getSiteSettings() {
  return await sanityClient.fetch(`
    *[_type == "siteSettings"][0] {
      name,
      tagline,
      description,
      phone,
      email,
      address,
      "logoUrl": logo.asset->url
    }
  `);
}

export async function getServices() {
  return await sanityClient.fetch(`
    *[_type == "service"] | order(order asc) {
      title,
      icon,
      description,
      image,
      features
    }
  `);
}

export async function getProjects() {
  return await sanityClient.fetch(`
    *[_type == "project"] | order(year desc) {
      title,
      slug,
      category,
      location,
      year,
      summary,
      "imageUrl": mainImage.asset->url,
      featured
    }
  `);
}

export async function getFeaturedProjects() {
  return await sanityClient.fetch(`
    *[_type == "project" && featured == true] | order(year desc) [0...3] {
      title,
      slug,
      category,
      location,
      year,
      summary,
      "imageUrl": mainImage.asset->url
    }
  `);
}

export async function getTestimonials() {
  return await sanityClient.fetch(`
    *[_type == "testimonial"] {
      name,
      project,
      quote
    }
  `);
}

export async function getTeamMembers() {
  return await sanityClient.fetch(`
    *[_type == "teamMember"] | order(order asc) {
      name,
      role,
      bio,
      "photoUrl": photo.asset->url
    }
  `);
}
