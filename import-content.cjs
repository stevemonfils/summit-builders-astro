// ============================================
// SANITY CONTENT IMPORT SCRIPT
// Run once to populate your Sanity project with
// all the Summit Builders content.
//
// Usage: node import-content.js
// ============================================

const { createClient } = require('@sanity/client');

const client = createClient({
  projectId: 'l5k7a1q4',
  dataset: 'production',
  token: process.env.SANITY_TOKEN,
  useCdn: false,
  apiVersion: '2024-01-01'
});

// ============================================
// ALL CONTENT TO IMPORT
// ============================================

const siteSettings = {
  _id: 'siteSettings',
  _type: 'siteSettings',
  name: 'Summit Builders',
  tagline: 'We Build It Right.',
  description: 'Premier general contractor serving the Greater Chicago Area. Residential and commercial construction, renovations, and project management.',
  phone: '(630) 555-0142',
  email: 'info@summitbuilders.com',
  address: '412 Main Street, Downers Grove, IL 60515'
};

const services = [
  { _type: 'service', title: 'New Construction', icon: '🏗️', description: 'Ground-up residential and commercial builds. From foundation to finish, we manage every phase with precision and care.', features: ['Custom home builds from your plans or ours', 'Full permitting and code compliance', 'Foundation, framing, mechanical, and finish work', 'Energy-efficient and smart home options'], order: 1 },
  { _type: 'service', title: 'Renovations', icon: '🔨', description: 'Kitchen remodels, bathroom upgrades, basement finishing, and whole-home renovations that transform your space.', features: ['Kitchen and bathroom remodels', 'Basement finishing and conversions', 'Whole-home modernization', 'Historic home restoration'], order: 2 },
  { _type: 'service', title: 'Additions', icon: '📐', description: 'Room additions, second stories, and bump-outs that seamlessly blend with your home\'s existing architecture.', features: ['Room additions and bump-outs', 'Second story additions', 'Garage conversions', 'Sunrooms and enclosed porches'], order: 3 },
  { _type: 'service', title: 'Commercial Buildouts', icon: '🏢', description: 'Retail spaces, restaurants, offices, and tenant improvements built to code and delivered on schedule.', features: ['Restaurant and retail buildouts', 'Office space construction', 'Tenant improvements', 'ADA compliance and accessibility'], order: 4 },
  { _type: 'service', title: 'Project Management', icon: '📋', description: 'Full-service construction management including scheduling, permitting, subcontractor coordination, and inspections.', features: ['Schedule and budget management', 'Subcontractor coordination', 'Permitting and inspections', 'Weekly progress reporting'], order: 5 },
  { _type: 'service', title: 'Emergency Repairs', icon: '⚡', description: 'Storm damage, structural issues, and urgent repairs handled quickly with quality workmanship.', features: ['Storm and water damage repair', 'Structural stabilization', 'Insurance claim assistance', '24-hour emergency response'], order: 6 }
];

const projects = [
  { _type: 'project', title: 'Riverside Modern Farmhouse', slug: { _type: 'slug', current: 'riverside-modern-farmhouse' }, category: 'New Construction', location: 'Hinsdale, IL', year: '2025', summary: 'A 3,800 sq ft modern farmhouse featuring open-concept living, a chef\'s kitchen with custom cabinetry, and a wraparound porch overlooking the Des Plaines River.', featured: true },
  { _type: 'project', title: 'Downtown DG Restaurant', slug: { _type: 'slug', current: 'downtown-dg-restaurant' }, category: 'Commercial Buildout', location: 'Downers Grove, IL', year: '2025', summary: 'Full commercial buildout for a 4,200 sq ft restaurant space including commercial kitchen, bar area, outdoor patio, and ADA-compliant facilities.', featured: true },
  { _type: 'project', title: 'Naperville Kitchen & Bath', slug: { _type: 'slug', current: 'naperville-kitchen-bath' }, category: 'Renovation', location: 'Naperville, IL', year: '2024', summary: 'Complete kitchen and master bathroom renovation in a 1990s colonial, featuring custom cabinetry, quartz countertops, and a spa-inspired master bath.', featured: true },
  { _type: 'project', title: 'Clarendon Hills Second Story', slug: { _type: 'slug', current: 'clarendon-hills-second-story' }, category: 'Addition', location: 'Clarendon Hills, IL', year: '2024', summary: 'Full second-story addition to a 1960s ranch, adding 1,400 sq ft including master suite, two bedrooms, and a shared bath.', featured: false },
  { _type: 'project', title: 'Westmont Office Buildout', slug: { _type: 'slug', current: 'westmont-office-buildout' }, category: 'Commercial Buildout', location: 'Westmont, IL', year: '2024', summary: 'Modern open-plan office conversion from warehouse space. 6,000 sq ft with conference rooms, break room, and server closet.', featured: false },
  { _type: 'project', title: 'Glen Ellyn Basement Finish', slug: { _type: 'slug', current: 'glen-ellyn-basement-finish' }, category: 'Renovation', location: 'Glen Ellyn, IL', year: '2023', summary: 'Full basement finishing including home theater, wet bar, guest bedroom with egress window, and full bathroom.', featured: false }
];

const testimonials = [
  { _type: 'testimonial', name: 'Mike & Sarah Brennan', project: 'Whole-Home Renovation, Naperville', quote: 'Summit Builders transformed our 1970s ranch into a modern family home. They were transparent about costs, stuck to the timeline, and the craftsmanship is incredible. We\'ve already recommended them to three neighbors.' },
  { _type: 'testimonial', name: 'David Chen', project: 'Commercial Buildout, Downers Grove', quote: 'Our restaurant buildout was complex — full kitchen, HVAC, ADA compliance — and Summit handled it all. They finished a week early and under budget.' },
  { _type: 'testimonial', name: 'Jennifer Walsh', project: 'Second Story Addition, Hinsdale', quote: 'Adding a second story to our cape cod felt daunting, but Summit made it seamless. The addition looks like it was always part of the original house.' }
];

const teamMembers = [
  { _type: 'teamMember', name: 'Mike Sullivan', role: 'Founder & President', bio: 'Third-generation carpenter. 30+ years in construction. Oversaw 500+ projects from foundation to finish.', order: 1 },
  { _type: 'teamMember', name: 'Sarah Mitchell', role: 'Director of Operations', bio: '15 years in construction management. Keeps every project on schedule and on budget. Licensed PE.', order: 2 },
  { _type: 'teamMember', name: 'Tom Ramirez', role: 'Senior Project Manager', bio: 'Specializes in commercial buildouts and large-scale renovations. 20 years in the trades.', order: 3 }
];

// ============================================
// IMPORT FUNCTION
// ============================================

async function importAll() {
  console.log('Starting content import...\n');

  // Site Settings
  try {
    await client.createOrReplace(siteSettings);
    console.log('✅ Site Settings imported');
  } catch (err) {
    console.error('❌ Site Settings failed:', err.message);
  }

  // Services
  for (const service of services) {
    try {
      await client.create(service);
      console.log(`✅ Service: ${service.title}`);
    } catch (err) {
      console.error(`❌ Service "${service.title}" failed:`, err.message);
    }
  }

  // Projects
  for (const project of projects) {
    try {
      await client.create(project);
      console.log(`✅ Project: ${project.title}`);
    } catch (err) {
      console.error(`❌ Project "${project.title}" failed:`, err.message);
    }
  }

  // Testimonials
  for (const testimonial of testimonials) {
    try {
      await client.create(testimonial);
      console.log(`✅ Testimonial: ${testimonial.name}`);
    } catch (err) {
      console.error(`❌ Testimonial "${testimonial.name}" failed:`, err.message);
    }
  }

  // Team Members
  for (const member of teamMembers) {
    try {
      await client.create(member);
      console.log(`✅ Team Member: ${member.name}`);
    } catch (err) {
      console.error(`❌ Team Member "${member.name}" failed:`, err.message);
    }
  }

  console.log('\n🎉 Import complete!');
}

importAll();
