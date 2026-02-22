# NURIA LABS Website Revamp - PRD

## Original Problem Statement
Revamp NURIA LABS HTML website with modern look and feel inspired by Revolut (fintech giant) and Apple (sophisticated design), acting as chief digital product designers of both brands.

## User Choices
- **Color Scheme**: Hybrid (dark hero/vault sections, light content sections)
- **Animation Style**: Combination of subtle micro-interactions (Apple) + bold transitions (Revolut)
- **Typography**: Designer's choice - selected Geist + Inter font pairing
- **Emphasis**: The Vault™ section prominently featured
- **Content**: All existing content preserved + expanded from uploaded HTML
- **Hero Background**: Premium animated canvas with particles
- **Logo**: Hexagonal Mark - AI/Blockchain themed with stylized N

## Contact Information
- **Address**: Rue Honore Longtin 76, 1090 Brussels, Belgium
- **Email**: info@nurialabs.com
- **Phone**: +32 485 264 181
- **Website**: www.nurialabs.com

## Architecture
- **Framework**: React 19 with Framer Motion for animations
- **Styling**: Tailwind CSS with custom design system
- **Type**: Single-page marketing website
- **Build Tool**: Create React App with CRACO
- **Hero Animation**: Custom WebGL-style canvas with particle system
- **Backend**: FastAPI with MongoDB

## User Personas
1. **C-Suite Executives** - Evaluating enterprise AI transformation
2. **Compliance Officers** - Seeking EU AI Act compliance solutions
3. **Technology Leaders** - Looking for comprehensive AI governance

## What's Been Implemented

### Phase 1: Initial Revamp (Feb 21, 2026)
1. **Navigation** - Glass-morphism sticky navbar with smooth scrolling
2. **Hero Section** - Dark theme, gold gradient text, animated background elements
3. **The Vault™ Section** - 10 global market coverage with detailed capabilities
4. **Solutions Section** - 12 Integrated Layers in clean light theme
5. **Compliance Section** - 10 jurisdictions with checkmark lists
6. **Timeline Section** - Regulatory events with status indicators
7. **Governance Section** - 6 feature cards with icons
8. **Academy Section** - 3 certification programs + stats
9. **ROI Calculator** - Interactive with dynamic calculations
10. **Pricing Section** - 3 tiers + premium tier
11. **Results Section** - 6 case studies with stats
12. **Contact Section** - Full form with backend integration
13. **Footer** - Brand logo, navigation links, social links

### Phase 2: Animated Hero Enhancement (Feb 21, 2026)
- **Interactive Particle System**: 80 particles with mouse attraction
- **Golden Accent Particles**: 30% of particles use brand gold
- **Connection Lines**: Particles connect when within 150px
- **Flowing Light Beams**: 3 Apple-style ambient light sweeps
- **Floating Gradient Orbs**: 3 Revolut-style large ambient orbs

### Phase 3: HTML Content Integration (Feb 22, 2026)
- **Enhanced Academy Section**:
  - Added icons to 3 main certification programs
  - Added Academy Pass (€99/month)
  - Added Academy Enterprise (€5K/year for 50 users)
  - Added 20+ Academy Modules card
  - Enhanced descriptions for each program

- **Expanded Timeline Section**:
  - Expanded from 6 to 10 global regulatory events
  - Added: China Generative AI Regulations
  - Added: Brazil AI Law
  - Added: India IT Rules 2021
  - Added: Middle East AI Ethics (UAE/KSA)
  - Added Global Critical Dates summary grid

- **Enhanced Premium Pricing**:
  - €500K+ tier with detailed description
  - €1M+ tier with detailed description
  - Improved layout with card boxes

## Design System
- **Colors**: Gold (#D4A574, #E8C4A0, #8C6A42), Dark (#020204, #0E0E10), Light (#FFFFFF, #F9F9FB)
- **Typography**: Geist (headings), Inter (body), Space Grotecast (accents)
- **Components**: Glass cards, gold gradient buttons, dark/light cards
- **Animations**: Framer Motion + Canvas particle system + CSS micro-interactions

## Testing Results
- Phase 1: 95% pass rate
- Phase 2: 98% pass rate  
- Phase 3: 95% pass rate
- Phase 4 (HTML Integration): 100% pass rate

## Prioritized Backlog

### P0 (Done)
- [x] Complete website revamp with all sections
- [x] Premium animated hero background
- [x] Social proof elements (Trust Badges, Testimonials)
- [x] Floating CTA and micro-interactions
- [x] Hexagonal Mark logo implementation
- [x] Contact information update
- [x] LinkedIn & X social links
- [x] Backend contact form submission
- [x] HTML content integration (Academy, Timeline, Pricing)

### P1 (Future Enhancements)
- [ ] Summary video for hero section
- [ ] Email notification on form submission (SendGrid/Resend)
- [ ] Admin dashboard for viewing inquiries

### P2 (Nice to Have)
- [ ] Leadership/Team section
- [ ] Video testimonials
- [ ] Interactive compliance map
- [ ] Live chat integration

### P3 (Backlog)
- [ ] Detailed Case Studies section
- [ ] Press/Media Mentions section
- [ ] Analytics tracking (Google Analytics/Plausible)
- [ ] SEO meta tags optimization
- [ ] Schema.org structured data

## Key API Endpoints
- `POST /api/contact` - Contact form submission (stores in MongoDB)

## Files Structure
```
/app/
├── backend/
│   ├── server.py      # FastAPI app with /api/contact endpoint
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/ui/  # Shadcn UI components
│   │   ├── App.js          # Main application (all sections)
│   │   ├── App.css         # All custom CSS styles
│   │   └── index.js
│   ├── package.json
│   └── tailwind.config.js
└── memory/
    └── PRD.md
```
