ACT AS:
A world-class Creative Developer (Awwwards-level) specializing in React, Framer Motion, and scroll-based cinematic experiences.

THE TASK:
Build a high-end "Scrollytelling" single-page website for a luxury hotel brand called "Cappa Luxury Hotel".

The core experience is a scroll-linked animation that plays a luxury hotel scene transformation (empty suite → lived-in luxury experience) using an EZGIF image sequence or GIF provided.

TECH STACK:
• Framework: React.js + Vite
• Styling: Tailwind CSS
• Animation: Framer Motion
• Rendering: HTML5 Canvas (for image sequence) OR optimized GIF playback fallback

VISUAL DIRECTION & COLOR:
• Seamless Blending: The background color of the website MUST exactly match the background of the animation frames/GIF so edges are invisible.
• Color Palette: Premium dark luxury theme (#0A0A0A or extracted from frames)
• Accent: Soft gold (#C8A96A) for highlights
• Text:
  - Headings: white / near-white
  - Body: muted white (opacity 60–70%)
• Typography: Inter or Playfair Display (luxury serif for headings, sans-serif for body)

INTERACTION:
• As the user scrolls, the animation (EZGIF sequence) should scrub forward and backward smoothly based on scroll position
• Maintain smooth 60fps performance
• Add subtle cinematic effects:
  - Fade transitions
  - Parallax overlays
  - Light motion blur feel

STRUCTURE (SINGLE PAGE):

1. HERO SECTION
• Fullscreen luxury hotel background
• Brand name: "Cappa Luxury Hotel"
• Tagline: "Experience Timeless Elegance"
• CTA: "Book Your Stay"
• Scroll indicator ("Scroll to Explore")

2. SCROLL ANIMATION SECTION (CORE)
• Canvas-based animation tied to scroll
• Use frames from:
  /public/frames/frame_001.jpg → frame_XXX.jpg
  OR provided EZGIF asset
• Ensure:
  - Preloading of frames
  - Smooth frame interpolation
  - Sticky container while scrolling
• Overlay text fades in/out:
  - "Where Comfort Meets Luxury"
  - "Every Detail Matters"
  - "Your Experience Begins Here"

3. ABOUT SECTION
• Short luxury brand story
• Smooth fade-in animation
• Elegant layout with image + text

4. ROOMS & SUITES SECTION
• Grid of room cards:
  - Image
  - Room name
  - Price per night
  - CTA: "View Room"
• Hover animations (scale + shadow)

5. AMENITIES SECTION
• Icon-based grid:
  - Spa
  - Pool
  - Restaurant
  - Gym
• Subtle motion on scroll (fade + slide)

6. GALLERY SECTION
• Masonry or grid layout
• Lightbox preview on click
• Smooth zoom animation

7. TESTIMONIALS SECTION
• Carousel using Framer Motion
• Auto-scroll or swipe

8. BOOKING SECTION (IMPORTANT)
• Form fields:
  - Name
  - Phone
  - Email
  - Check-in / Check-out
  - Guests
  - Room type
  - Message
• Submission:
  - WhatsApp (wa.me link with prefilled message)
  - Email (mailto link)
• Add validation and success feedback

9. CONTACT / LOCATION SECTION
• Contact details
• Embedded map placeholder
• Clean layout

10. FOOTER
• Logo
• Links
• Social icons
• CTA button

ANIMATION DETAILS:
• Use Framer Motion for:
  - Fade-in on scroll
  - Staggered animations
  - Parallax effects
• Use requestAnimationFrame for canvas rendering
• Optimize performance with:
  - Lazy loading
  - Image compression
  - Debounced scroll handling

RESPONSIVENESS:
• Fully responsive (mobile-first)
• Optimize animation performance on mobile (reduce frames if needed)

ACCESSIBILITY:
• Proper semantic HTML
• Alt text for images
• Keyboard navigation support

OUTPUT:
Generate clean, modular React components with reusable structure.
Ensure production-ready code with clear file structure.

NOTES:
• Allow easy replacement of animation frames (configurable frame count)
• Ensure animation works even if only a GIF is provided (fallback mode)