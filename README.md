 # Ontra Labs Website

 Marketing site for Ontra Labs, highlighting veterinary healthcare solutions, AI field decision intelligence, and therapeutic innovation.

 ## Overview

 The site is a single-page experience built with React and Motion, designed to communicate Ontra Labs' mission, capabilities, and impact areas. Content is component-driven and organized by section.

 ## Key Sections

 - Hero: Brand statement and primary positioning.
 - Intro: Purpose-led narrative.
 - Mission, Vision, Purpose: Core pillars and strategic direction.
 - Capabilities: Veterinary, AI intelligence, therapeutics, access, clinical development.
 - Veterinary Solutions: Product categories and formulation types.
 - AI Field Intelligence: Workflow, capabilities, and target buyers.
 - Process: End-to-end R&D and delivery lifecycle.
 - Work: Recent programs and initiatives.
 - Insights: Featured and recent articles.
 - Testimonials: Partner and customer quotes.
 - Footer: CTA, navigation, and contact.

 ## Tech Stack

 - React + TypeScript
 - Vite
 - Motion (animations)
 - Tailwind CSS (utility classes)

 ## Project Structure

 - `index.html`: Document shell and metadata.
 - `src/main.tsx`: Application entry.
 - `src/app/App.tsx`: Page composition.
 - `src/app/components/`: Section components for the homepage.
 - `src/styles/`: Global styles and theme tokens.
 - `src/assets/`: Local images and brand assets.

 ## Scripts

 - `npm run dev`: Start the dev server.
 - `npm run build`: Production build.
 - `npm run preview`: Preview the production build.

 ## Running the Code

 Run `npm i` to install the dependencies.

 Run `npm run dev` to start the development server.

 ## Metadata

 The homepage metadata (title, description, Open Graph, Twitter) is defined in `index.html`.
 Update these if messaging, positioning, or brand language changes.

 ## Content Updates

 Most homepage copy lives in component files under `src/app/components/`.
 For common edits:

 - Brand tagline: `src/app/components/Hero.tsx`
 - Purpose statement: `src/app/components/Intro.tsx`
 - Mission/Vision/Purpose: `src/app/components/MissionVisionPurpose.tsx`
 - Capabilities: `src/app/components/Capabilities.tsx`
 - Veterinary products and categories: `src/app/components/VeterinarySolutions.tsx`
 - AI product messaging: `src/app/components/AIFieldIntelligence.tsx`
 - Process steps: `src/app/components/Process.tsx`
 - Insights: `src/app/components/Insights.tsx`
 - Testimonials: `src/app/components/Testimonials.tsx`
 - Footer CTA and links: `src/app/components/Footer.tsx`

