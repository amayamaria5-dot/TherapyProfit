# Design Guidelines: Counselling Session Platform

## Design Approach: Reference-Based (Healthcare/Wellness)
**Primary References**: BetterHelp, Headspace, Calm, Talkspace
**Rationale**: Healthcare/wellness apps require trust-building through professional design, calming aesthetics, and clear information hierarchy while maintaining approachability.

## Core Design Principles
1. **Trust & Credibility**: Professional visual language with credibility indicators
2. **Emotional Calm**: Soothing color palette and generous whitespace
3. **Clear Hierarchy**: Distinct visual separation between AI and human counsellor paths
4. **Transparent Pricing**: Upfront, clear cost communication

## Color Palette

**Primary Brand Colors**:
- Primary: 210 85% 45% (Deep trustworthy blue)
- Primary Light: 210 75% 92% (Soft sky blue backgrounds)
- Text Primary: 220 20% 20% (Near black, readable)

**Accent & Supporting**:
- Success/Trust: 160 60% 45% (Calming teal)
- AI Session: 260 50% 60% (Gentle purple - tech-friendly)
- Human Session: 200 70% 50% (Warm professional blue)
- Neutral: 220 15% 96% (Soft background)

**Dark Mode**:
- Background: 220 20% 12%
- Surface: 220 18% 18%
- Primary Dark: 210 75% 55%

## Typography

**Font Stack**:
- Primary: 'Inter' or 'Source Sans Pro' (professional, readable)
- Headings: 'Sora' or 'Outfit' (modern, approachable)

**Type Scale**:
- Hero Headline: text-5xl to text-6xl, font-bold
- Section Headers: text-3xl to text-4xl, font-semibold
- Card Titles: text-xl, font-semibold
- Body Text: text-base, font-normal, leading-relaxed
- Small Print: text-sm, opacity-80

## Layout System

**Spacing Primitives**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24
- Component gaps: gap-4 to gap-6
- Section padding: py-16 to py-24 (desktop), py-12 (mobile)
- Card padding: p-6 to p-8
- Container max-width: max-w-7xl

**Grid Patterns**:
- Session type cards: 2 columns (AI vs Human) on desktop, stacked on mobile
- Counsellor profiles: 3-column grid (lg:grid-cols-3 md:grid-cols-2)
- Session history: Single column with cards

## Component Library

**Navigation**:
- Sticky header with subtle backdrop blur
- Primary CTA: "Book Session" button (prominent, right-aligned)
- User menu with session balance/credits indicator

**Session Selection Cards** (Hero/Primary):
- Large, equal-width cards for AI vs Human options
- Clear pricing display (AI: "$X/session", Human: "$Y/session")
- Icon differentiation (robot/sparkle for AI, person/heart for human)
- "Choose" CTA buttons with distinct colors per type
- Trust indicators: "Available 24/7" (AI), "Licensed Professionals" (Human)

**AI Chat Interface**:
- Clean messaging UI with sender distinction
- Counsellor avatar (calming abstract icon)
- Typing indicators with subtle animation
- Message input with rounded corners and focus states
- Session timer and cost tracker (subtle, top corner)

**Booking Calendar**:
- Month view with available dates highlighted
- Time slot grid (15-30 min intervals)
- Counsellor mini-profile beside calendar
- Inline total cost calculator

**Payment Flow**:
- Stripe Elements with custom styling matching theme
- Security badges (SSL, secure payment icons)
- Clear breakdown: Session cost + any fees
- Save payment method option with privacy note

**Session History Dashboard**:
- Timeline view with date separators
- Card format: Date, Type (AI/Human), Duration, Cost
- "Resume" button for AI sessions
- Download transcript option (if available)

**Counsellor Profiles**:
- Professional photo (rounded)
- Specialty tags (depression, anxiety, relationships)
- Brief bio (2-3 lines)
- Availability indicator (green dot)
- Rating/reviews (stars + count)
- "Book Session" CTA per profile

## Visual Elements

**Illustrations & Icons**:
- Use Heroicons for UI elements
- Abstract, calming illustrations for empty states
- Avoid clinical/medical imagery, prefer abstract wellness visuals

**Images**:
- **Hero Section**: Large, calming hero image (meditation, peaceful nature, abstract flowing shapes) with overlay gradient for text readability. Image should convey safety and tranquility.
- **Counsellor Photos**: Professional headshots with consistent cropping/background treatment
- **Section Backgrounds**: Subtle gradient overlays (primary-light to white) for visual interest without distraction

**Cards & Containers**:
- Soft shadows: shadow-sm to shadow-md
- Rounded corners: rounded-xl to rounded-2xl
- Subtle borders on hover: border border-gray-200 hover:border-primary
- Glass morphism for overlays: backdrop-blur-md with opacity

**Buttons**:
- Primary: Solid fill with primary color, white text
- Secondary: Outline with primary border, primary text
- AI Session: Purple-tinted variant
- Human Session: Blue-tinted variant
- All buttons: rounded-lg, px-6 py-3, font-medium

## Animations & Interactions

**Minimal, Purposeful Motion**:
- Card hover: Subtle lift (translate-y-1) with shadow increase
- Page transitions: Fade-in with slight upward movement
- Loading states: Gentle pulse for skeletons
- Message appearance: Slide-in from respective side
- NO distracting auto-playing animations

**Micro-interactions**:
- Payment success: Checkmark animation with color shift
- Booking confirmation: Calendar date highlight pulse
- Session start: Fade-in chat interface

## Accessibility & Trust Elements

**Dark Mode**: Full implementation across all components, forms, and inputs with consistent contrast ratios

**Trust Indicators**:
- Display: "256-bit encryption", "HIPAA compliant" badges in footer
- Payment: Stripe badge + accepted card logos
- Testimonials: 5-star rating with count near hero
- Privacy: "Your conversations are private" with lock icon

**Responsive Behavior**:
- Mobile: Stack all multi-column layouts
- Tablet: 2-column max
- Desktop: Full grid layouts
- Touch targets: Minimum 44x44px for mobile

## Page Structure

**Landing Page**:
1. Hero with calming image + headline: "Professional Counselling, Your Way"
2. Session type selection (AI vs Human cards)
3. How it works (3-4 steps with icons)
4. Counsellor showcase (if human option)
5. Pricing transparency section
6. Trust indicators & testimonials
7. Final CTA with session balance offer
8. Footer with privacy/security badges

**Session Interface**:
- Full-height layout with chat/booking as primary content
- Minimal chrome, focus on conversation/booking flow
- Persistent session info bar (type, cost, time)
- Exit/pause buttons (careful placement, confirmation dialogs)

This design creates a professional, trustworthy counselling platform that balances emotional approachability with business functionality.