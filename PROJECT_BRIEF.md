# PROJECT: A SPECIAL BIRTHDAY WEBSITE FOR SOVI SOGI PUTRI

## 1. ROLE & OBJECTIVE

You are an expert Senior Frontend Engineer, UI/UX Designer, and Creative Web Developer.

I want you to build a beautiful, interactive, emotionally engaging birthday website dedicated to someone very special to me.

Her name is **Sovi Sogi Putri**.

This website is a personal birthday gift. It should feel like a digital love letter: intimate, romantic, playful, nostalgic, emotional, and beautifully designed.

The experience should make her smile, laugh, remember beautiful moments, and hopefully feel emotional when exploring the website.

Do not create a generic birthday template. I want something that feels personal, thoughtfully designed, and visually memorable.

**Important:** Do not stop after generating a design or implementation plan. Actually build the complete working website, implement its functionality, and verify that it runs correctly.

---

## 2. TECH STACK

Use the following technologies:

- Framework: Next.js with App Router
- Language: JavaScript (NOT TypeScript)
- Styling: Tailwind CSS
- Animation: Framer Motion or Motion, whichever is most suitable
- Icons: Lucide React, if needed
- Font: Google Fonts through Next.js Font Optimization, if appropriate

Keep the code clean, reusable, modular, and easy to customize.

Avoid unnecessary dependencies.

The website must be responsive and work beautifully on desktop, tablet, and mobile devices.

---

## 3. DESIGN DIRECTION

The overall visual direction should be:

- Minimalist
- Modern 2026 aesthetic
- Romantic and intimate
- Soft and elegant
- Lovely but not childish
- Playful in small details
- Nostalgic and emotional
- Premium editorial-style layout

### Color Palette

Sovi loves purple, blue, and other lovely colors.

Use a harmonious palette inspired by:

- Lavender
- Soft purple
- Periwinkle blue
- Pastel blue
- Soft pink
- Cream or warm white
- Deep midnight purple for contrast

Suggested colors:

- Primary: `#A78BFA`
- Secondary: `#A5B4FC`
- Accent: `#F0ABFC`
- Background: `#FAF8FF`
- Text: `#302B45`

You may adjust these colors to achieve a more sophisticated visual result.

Use subtle gradients, soft ambient lighting, delicate shadows, subtle grain textures, and beautiful typography.

Avoid excessive hearts, oversized decorations, loud colors, or childish birthday elements.

The result should feel like a combination of a romantic digital scrapbook, an editorial photography portfolio, and a personal love letter.

---

# 4. PAGE ONE: THE BIRTHDAY LANDING PAGE

Route: `/`

This is the first page she will see.

### Hero Section

Create a beautiful and immersive opening screen.

Display the following information:

**SPECIAL DAY FOR SOVI SOGI PUTRI**

Birthday date:

**30 NOVEMBER 2005**

Also display her current age dynamically.

Her age must be calculated based on her date of birth, not hardcoded.

As of November 26, 2026, she is 20 years old and will turn 21 on November 30, 2026.

### Countdown Timer

Below the birthday information, create an elegant countdown timer.

The countdown must display:

- Days
- Hours
- Minutes
- Seconds

Target date:

`30 November 2026, 00:00:00 WIB`

Use this exact target timestamp:

`2026-11-30T00:00:00+07:00`

The countdown must update every second.

### IMPORTANT: CONDITIONAL ACCESS LOGIC

This logic is extremely important.

**Before November 30, 2026:**

- Display the countdown normally.
- Hide the birthday surprise button.
- Hide the birthday message.
- Hide the journey button.
- The user must not be able to access the surprise prematurely.

**On or after November 30, 2026:**

- Stop the countdown at zero.
- Display a beautiful animated button.
- The button text must be:

`Open it, my love ♡`

- When clicked, reveal the birthday message section with a beautiful entrance animation.

The unlock condition must be based on the actual current time, not a manually configured flag.

Use WIB (Asia/Jakarta) as the reference timezone.

Once unlocked, the website must remain unlocked permanently. Do not reset the countdown to the next birthday.

---

# 5. THE BIRTHDAY LETTER

After she clicks `Open it, my love ♡`, reveal a large, beautifully designed message card.

This should resemble an elegant digital letter or personal love note.

Design inspiration:

- A beautiful letter card.
- Soft lavender or cream background.
- Subtle border and shadows.
- Elegant typography.
- Comfortable line spacing.
- Smooth entrance animation.
- A small romantic decorative detail.

The message should be displayed as readable text, not as an editable input field.

I will write and customize the actual birthday message myself.

Therefore, create a dedicated content file:

`src/data/birthdayContent.js`

Put the birthday message inside a clearly identifiable variable:

`birthdayMessage`

Use placeholder text for now.

Make sure I can easily change the entire message without modifying the component structure.

Support paragraphs and line breaks.

### Journey Button

Below the birthday message card, display another beautiful button:

`See Our Journey ♡`

When clicked, navigate to:

`/journey`

Use Next.js navigation.

---

# 6. PAGE TWO: OUR JOURNEY / FLASHBACK

Route: `/journey`

This is one of the most important parts of the website.

I want to create an emotional visual journey showing Sovi's life through her photographs, starting from her childhood until she becomes the person she is today.

I know she really loves photobooths, Polaroid pictures, and aesthetic photography.

Use this as the primary inspiration for this page.

### Visual Concept

Imagine an elegant digital photobooth scrapbook.

The page should look like a carefully curated photography journal.

Use:

- Polaroid-style photo frames.
- White photo borders.
- Soft realistic shadows.
- Slightly rotated photographs.
- Subtle tape or scrapbook-inspired details.
- Different photo sizes.
- Asymmetrical layouts.
- Beautiful typography.
- Smooth scrolling animations.

Do not make every photograph look identical.

The layout should feel organic, personal, and naturally arranged.

### Photo Layout

Create a responsive photography layout using two-column or staggered grid arrangements.

Photographs should appear alternately on the left and right sides.

For each memory:

**When the photograph is on the left:**

Display its corresponding emotional caption or story on the right.

**When the photograph is on the right:**

Display the story on the left.

Alternate the arrangement throughout the page.

Some sections may contain two or three smaller photographs arranged together to create a photobooth collage.

Mix different photograph sizes and spacing to make the page feel like a real scrapbook.

### Scroll Animations

This page must feel alive while scrolling.

Use smooth, elegant animations:

- Photographs gradually fade in.
- Images slide gently into their positions.
- Captions reveal themselves as the user scrolls.
- Different elements have slightly staggered animation delays.
- Small rotation or scale animations may be used.
- Use Intersection Observer or Framer Motion's viewport animations.

The animations should be smooth and subtle.

Do not over-animate everything.

Respect `prefers-reduced-motion` for accessibility.

### Photography Data Structure

Create a dedicated data file:

`src/data/memories.js`

Use an array of objects.

Each memory should have:

- `id`
- `image`
- `year` or `age`
- `title`
- `caption`
- `side` (left or right)

Example structure:

```javascript
export const memories = [
  {
    id: 1,
    image: "/images/memories/childhood-01.jpg",
    year: "2007",
    title: "A Little Girl With Big Dreams",
    caption: "A little moment from the beginning of a beautiful story.",
    side: "left"
  },
  {
    id: 2,
    image: "/images/memories/childhood-02.jpg",
    year: "2010",
    title: "Growing Up",
    caption: "Another little chapter worth remembering.",
    side: "right"
  }
];
```

Use placeholder images initially.

Do not generate fake photographs of Sovi or use random stock photos to represent her life.

I will provide the actual photographs myself.

Make it very easy to add, remove, reorder, and edit photographs through the data file.

Use graceful image fallbacks when an image is missing.

### The Emotional Experience

This page should gradually create a feeling of nostalgia.

The beginning should feel playful and cute, like looking through childhood photographs.

As the journey progresses, the design and captions should feel more mature and emotional.

The final photographs should represent her growth into the beautiful person she is today.

Do not invent specific life events, family stories, achievements, or personal details. I will customize the captions myself.

---

# 7. FINAL SECTION: A PRAYER AND WISHES FOR HER

After the final photograph and memory section, create a beautiful closing section.

The transition should feel like reaching the final page of a personal scrapbook.

**IMPORTANT:** When the user reaches the final memory, automatically transition to the final wishes section using a smooth scroll animation.

Use an Intersection Observer or an appropriate scroll-triggered animation.

Do not make the transition abrupt.

Also provide a small manual navigation option in case the user wants to skip the automatic transition.

### Visual Direction

This section should feel calmer, more intimate, and emotionally meaningful.

Use:

- A beautiful lavender-blue gradient.
- Soft ambient glowing lights.
- Elegant typography.
- Minimal decorative elements.
- Comfortable spacing.
- Gentle floating animations, used sparingly.

### Content

Display a heartfelt message containing my prayers and best wishes for her future.

I will customize the actual text myself.

Create another editable content variable in:

`src/data/birthdayContent.js`

Use:

`birthdayWishes`

The text should support multiple paragraphs and line breaks.

At the bottom, create a beautiful closing signature:

`With all my love ♡`

Make the ending feel warm, personal, and memorable.

---

# 8. BACKGROUND MUSIC

I want the website to have calm background music while she reads the birthday message and explores the memories.

Use a persistent music player that remains available when navigating between pages.

### Music Requirements

- Use an HTML audio element.
- Music file location: `/audio/background.mp3`
- Create a beautiful custom music player.
- Include play/pause controls.
- Include a mute or volume control.
- Show a small music indicator or animation when music is playing.
- Keep the music player visually minimal and elegant.
- Maintain music playback across navigation between `/` and `/journey`, if possible.

IMPORTANT:

Do not force autoplay with sound when the website first loads because browsers may block it.

Allow the user to start the music through a clear play button.

After the user starts playback, maintain the music state during navigation.

If the music file does not exist, the website must still work normally without errors.

I will replace the music file myself.

Use an appropriate royalty-free or personally owned music file. Do not download copyrighted music without permission.

---

# 9. PROJECT STRUCTURE

Organize the application cleanly.

Suggested structure:

```text
src/
├── app/
│   ├── layout.js
│   ├── page.js
│   ├── globals.css
│   └── journey/
│       └── page.js
│
├── components/
│   ├── CountdownTimer.js
│   ├── BirthdayReveal.js
│   ├── BirthdayLetter.js
│   ├── MusicPlayer.js
│   ├── MemoryCard.js
│   ├── MemoryGallery.js
│   └── FinalWishes.js
│
├── data/
│   ├── birthdayContent.js
│   └── memories.js
│
public/
├── images/
│   └── memories/
│       ├── childhood-01.jpg
│       ├── childhood-02.jpg
│       └── ...
│
└── audio/
    └── background.mp3
```

You may improve this structure when necessary, but keep the code modular and easy to maintain.

---

# 10. UI/UX QUALITY REQUIREMENTS

The final result must meet these requirements:

1. The website must look professionally designed, not like a generic AI-generated template.
2. The romantic atmosphere must be present without making the design overly decorative.
3. Typography must be carefully selected and visually balanced.
4. Use generous whitespace and consistent spacing.
5. Every animation must have a purpose.
6. Every button must work.
7. Navigation between pages must work correctly.
8. The countdown and birthday unlock logic must work correctly.
9. All content must be easy to customize from dedicated data files.
10. The website must be responsive, particularly on mobile devices.
11. Avoid horizontal overflow.
12. Optimize image loading and use appropriate image dimensions.
13. Use semantic HTML and accessible interactive elements.
14. Handle missing images and missing audio gracefully.
15. Maintain a consistent visual identity across all pages.

The mobile experience is especially important because she will most likely open this website using her smartphone.

---

# 11. DEVELOPMENT INSTRUCTIONS

Before coding:

1. Inspect the current project directory.
2. Check the existing dependencies and project configuration.
3. If the project is empty, initialize a Next.js application with JavaScript and Tailwind CSS.
4. Plan the reusable components and data structure.

Then implement the complete website.

After implementation:

1. Run the development server.
2. Check for compilation errors.
3. Check the browser console for runtime errors.
4. Test the countdown logic.
5. Test the birthday unlock condition.
6. Test the message reveal interaction.
7. Test navigation to the journey page.
8. Test the scroll animations and automatic final-section transition.
9. Test the music player.
10. Test responsive layouts on mobile and desktop.
11. Run the production build and fix any errors.

Do not leave important features as non-functional mockups.

Do not replace actual functionality with static screenshots.

If something cannot be implemented exactly as requested, explain the limitation and provide the best working alternative.

---

# 12. FINAL CREATIVE DIRECTION

I want this website to tell a story.

The experience should follow this emotional progression:

**ACT 1: ANTICIPATION**

A beautiful birthday landing page with a countdown that builds excitement.

**ACT 2: SURPRISE**

A special button appears when her birthday arrives, revealing a personal letter from me.

**ACT 3: NOSTALGIA**

She explores her childhood photographs, memories, and little stories through an interactive Polaroid-inspired scrapbook.

**ACT 4: LOVE & PRAYERS**

The journey ends with heartfelt wishes and prayers for her future.

The entire website should feel like a personal experience created specifically for one person, not a website made for everyone.

Prioritize emotional storytelling, visual quality, smooth interactions, and intimate details.

**My ultimate goal is simple: when Sovi opens this website, I want her to feel that every little detail was made with love, especially for her.**

Now build the complete website.