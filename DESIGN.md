---
name: Soft Deal IT
description: Software & Digital Agency — Rajshahi, Bangladesh
colors:
  workshop-navy: "#0A2540"
  workshop-navy-deep: "#061729"
  signal-teal: "#14B8A6"
  ember-orange: "#F97316"
  ember-orange-deep: "#EA580C"
  mist: "#F1F5F9"
  paper: "#FFFFFF"
  hairline: "#E2E8F0"
typography:
  display:
    fontFamily: "Poppins, Geist, Arial, Helvetica, sans-serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "0em"
  headline:
    fontFamily: "Poppins, Geist, Arial, Helvetica, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.2
  title:
    fontFamily: "Poppins, Geist, Arial, Helvetica, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.4
  body:
    fontFamily: "Poppins, Geist, Arial, Helvetica, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  body-small:
    fontFamily: "Poppins, Geist, Arial, Helvetica, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Poppins, Geist, Arial, Helvetica, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.333
    letterSpacing: "0.2em"
rounded:
  md: "6px"
  lg: "8px"
  xl: "12px"
  2xl: "16px"
  full: "9999px"
spacing:
  gutter-sm: "16px"
  gutter-md: "24px"
  gutter-lg: "32px"
  card-pad: "24px"
  card-pad-lg: "32px"
  section-y: "80px"
  section-y-sm: "64px"
components:
  button-primary:
    backgroundColor: "{colors.ember-orange}"
    textColor: "{colors.paper}"
    rounded: "{rounded.full}"
    padding: "10px 24px"
  button-primary-hover:
    backgroundColor: "{colors.ember-orange-deep}"
  button-teal:
    backgroundColor: "{colors.signal-teal}"
    textColor: "{colors.workshop-navy}"
    rounded: "{rounded.full}"
    padding: "10px 24px"
  button-navy:
    backgroundColor: "{colors.workshop-navy}"
    textColor: "{colors.paper}"
    rounded: "{rounded.full}"
    padding: "12px 24px"
  button-navy-hover:
    backgroundColor: "{colors.signal-teal}"
  card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.workshop-navy}"
    rounded: "{rounded.2xl}"
    padding: "{spacing.card-pad}"
  panel-dark:
    backgroundColor: "{colors.workshop-navy}"
    textColor: "{colors.mist}"
    rounded: "{rounded.2xl}"
    padding: "{spacing.card-pad-lg}"
  eyebrow:
    textColor: "{colors.signal-teal}"
    typography: "{typography.label}"
  navbar:
    height: "64px"
---

# Design System: Soft Deal IT

## Overview

**Creative North Star: "The Trusted Workshop"**

Soft Deal IT should look like a calm, well-ordered workshop. In this workshop, a small team builds software that businesses depend on every day. Deep navy is the workbench: stable, serious, and constant. Signal Teal marks the craft in the details, such as eyebrows, icons, active states, and borders that light up on hover. Ember Orange is used only when the visitor should act. The page should feel organized and confident, never flashy. Trust comes from clear structure and readable text, not from decoration.

The site alternates between two surfaces. Dark navy bands hold the hero, footer, and closing calls to action. Light Mist sections hold the working content, which is white cards with thin borders. This rhythm keeps long pages easy to scan for both audiences: a shop owner in Bangladesh and an international buyer.

**Key Characteristics:**
- Dark navy bands frame light Mist working sections.
- Teal is the only accent for status, labels, and hover states. Orange is the only color for actions.
- Primary buttons are pill-shaped. Cards have soft corners (16px radius) and thin slate borders.
- A small uppercase teal eyebrow sits above most section headings.
- Light surfaces stay flat. Glow appears only on the main call to action and the hero visual.

## Colors

The palette uses three working colors on two grounds: navy for structure, teal for signal, and orange for action.

### Primary
- **Workshop Navy** (#0A2540): This is the brand's base color. It is the background of the hero, footer, dark panels, and navy buttons, and the color of all headings and body text on light surfaces. Secondary text on light surfaces uses it at 70–75% opacity.
- **Workshop Navy Deep** (#061729): Used for depth inside dark bands, such as the end of the hero gradient, inset surfaces, and secondary buttons on dark backgrounds.

### Secondary
- **Signal Teal** (#14B8A6): The accent for eyebrows, icons, active nav underlines, hover borders (at 50–60%), and the teal button. On dark grounds it also tints surfaces at 10–20%.

### Tertiary
- **Ember Orange** (#F97316): Used only for actions. Main CTAs such as "Get a Quote" and "Apply Now" use it, and so do a few icons that mark experience or effort.
- **Ember Orange Deep** (#EA580C): The hover state for Ember Orange.

### Neutral
- **Mist** (#F1F5F9): The page background for light sections, and the text color on dark bands, where secondary text uses it at 60–75% opacity.
- **Paper** (#FFFFFF): The card surface.
- **Hairline** (#E2E8F0): The default border for cards and panels on light grounds.

### Named Rules
**The One Action Color Rule.** Ember Orange means "do this." Each view has one orange primary action per group. Never use orange as decoration.

**The Signal Rule.** Teal marks state and craft: labels, icons, hover, and active states. Never use teal for body text on light grounds.

## Typography

**Body and Display Font:** Poppins (400, 500, 600, 700), loaded from Google Fonts, with Geist, Arial, and Helvetica as fallbacks. One geometric sans carries the whole site. Hierarchy comes from weight and size, not from a second typeface.

### Hierarchy
- **Display** (700, 3rem growing to 3.35rem on wide screens, line-height 1.15): Used only for the hero headline. On inner pages, h1 uses 1.875–3rem.
- **Headline** (700, 1.875rem on mobile and 2.25rem from `sm`): Section headings, usually centered under an eyebrow.
- **Title** (700, 1.25rem): Card and job titles, and panel headings.
- **Body** (400, 1rem, line-height 1.625): Lead paragraphs. Keep the measure at `max-w-2xl` (42rem) or narrower.
- **Body Small** (400, 0.875rem, line-height 1.625): Card descriptions, lists, and most supporting text.
- **Label** (600, 0.75rem, uppercase, tracking 0.2em; 0.18em in some places): Teal eyebrows above headings. Meta rows use 0.75rem medium without the uppercase treatment.

### Named Rules
**The Eyebrow Rule.** A section heading gets at most one teal uppercase eyebrow. The eyebrow names the section in one to three words. It never repeats the heading.

## Layout

- **Container:** Content sits in `max-w-7xl` (80rem), centered, with side gutters of 16px, 24px from `sm`, and 32px from `lg`. Text blocks inside the container narrow to `max-w-2xl`, `max-w-3xl`, or `max-w-4xl`.
- **Section rhythm:** Sections use 80px vertical padding (`py-20`) on desktop and 64px (`py-16`) on mobile. A heading block sits about 48px above its content (`mb-12`).
- **Grids:** Grids start as a single column and grow to 2 columns at `md`, then 3 or 4 columns at `lg`. Card grids use 24px gaps (`gap-6`).
- **Breakpoints:** Tailwind defaults: `sm` 640px, `md` 768px, `lg` 1024px, and `xl` 1280px. The navbar collapses to a menu below `md`.
- **Fixed navigation:** The navbar is 64px tall and fixed to the top, so pages begin with `pt-16` or `pt-20`.

## Elevation & Depth

Light surfaces are flat and get their depth from tone, with white cards on a Mist ground. Shadows on those surfaces are quiet. Glow is the one exception, and it is reserved for the main action and the hero.

**Shadow Vocabulary**
- **Resting card** (`shadow-sm`, 0 1px 2px rgba(0,0,0,0.05)): The default shadow for cards and panels on Mist.
- **Lifted card on hover** (`shadow-lg`, 0 10px 15px -3px rgba(0,0,0,0.1)): Appears on hover, together with a teal border.
- **Ember glow** (0 0 20px rgba(249,115,22,0.45)): Used on the navbar CTA and the primary CTA in the pricing section.
- **Hero CTA shadow** (0 6px 20px rgba(249,115,22,0.3)): Used on the hero's primary button. It grows to 0 8px 24px at 0.4 opacity on hover.
- **Hero visual shadow** (0 24px 60px rgba(0,0,0,0.5)): Used under the hero device image. The image has no halo behind it.
- **Featured panel** (0 20px 50px rgba(10,37,64,0.28)): Used for the highlighted pricing card.

### Named Rules
**The Earned Glow Rule.** Glow appears only on the most important action in a view and on the hero visual. Never add glow to cards, text, or secondary buttons.

## Shapes

Corners are soft and consistent.
- **Pills** (9999px) for buttons, badges, and chips.
- **Cards and panels** (16px, `rounded-2xl`).
- **Inner tiles and mobile nav items** (12px and 8px).
- **Form inputs** (6px).
- **Borders:** 1px Hairline on light grounds. On dark grounds, borders are teal at 30–40% opacity. The featured pricing card uses a 2px teal border.
- **Icons:** Lucide, 16px inline with text and 20px in lists.

## Components

### Buttons
Every button is pill-shaped and uses 14px semibold text. An arrow icon after the label marks forward motion.
- **Primary (Ember):** Orange background with white text and 10–14px by 24–28px padding. Hover changes the background to Ember Orange Deep. In the hero, hover also lifts the button 2px.
- **Teal:** Signal Teal background with navy text. It is the secondary action on dark panels. Hover lowers the teal to 90%.
- **Navy:** Workshop Navy background with white text, used on light grounds. Hover turns it Signal Teal.
- **Ghost on dark:** Navy Deep at 75%, with a teal border at 40% and Mist text. Hover adds a teal tint.
- **Focus:** Every focusable element gets a global 2px Signal Teal outline with a 2px offset (`:focus-visible` in `globals.css`). Text selection is teal at 30%.
- **Markup:** A link that looks like a button is a styled `<Link>`. Never nest a `<button>` inside a `<Link>`.

### Cards
Cards use Paper background, a 16px radius, a Hairline border, and `shadow-sm`. Padding is 24px, or 28–32px from `sm`. Hover turns the border teal at 50% and lifts the card to `shadow-lg`. A card's content reads title, then a teal and orange icon meta row, then the description, then a full-width primary button at the bottom.

### Dark Panel (Signature)
The dark panel is the workshop's closing statement. It has a Workshop Navy fill, a teal border at 30%, a 16px radius, 32–40px padding, and centered text. It holds a 1.5rem heading, Mist text at 75%, and a teal or orange pill button. Pages use it to end a section, for example "Don't See the Right Role?" and "How to Apply".

### Eyebrow + Heading Block
This block puts a teal uppercase label above a bold navy headline and a short paragraph at 70% navy. It is centered in section headers and left-aligned in heroes.

### Navigation
The navbar is fixed and 64px tall. Links are 14px medium text with a 2px teal underline that marks the active route. An ember pill CTA with glow sits on the right. Below `md`, the links move into a toggle menu with 8px-radius rows.

### Inputs
Inputs use the shadcn defaults: 36px height, 6px radius, a 1px border, and a 1px focus ring. They are visually neutral and have not been tuned to the brand.

### Floating WhatsApp Widget
A WhatsApp button stays fixed on every page and opens a menu of conversation topics.

## Do's and Don'ts

### Do:
- **Do** use Workshop Navy (#0A2540) for headings and body text on light grounds, and step down to 70–75% opacity for secondary text.
- **Do** frame pages as dark navy hero, then light Mist working sections, then a dark closing panel or CTA.
- **Do** give each view one Ember Orange (#F97316) primary action, with the pill shape and an arrow icon.
- **Do** use cards with a 16px radius, a Hairline (#E2E8F0) border, and `shadow-sm`, and a teal border on hover.
- **Do** keep content inside `max-w-7xl` with 16, 24, and 32px gutters.
- **Do** keep claims honest: show only the proof that PRODUCT.md confirms.

### Don't:
- **Don't** add hues outside navy, teal, orange, Mist, and white.
- **Don't** reintroduce green. The shadcn `primary` token now maps to Ember Orange and `ring` maps to Signal Teal.
- **Don't** put glow shadows on cards, text, or secondary buttons (The Earned Glow Rule).
- **Don't** use Ember Orange for decoration, backgrounds, or large surfaces.
- **Don't** add a second typeface. Poppins carries every role.
