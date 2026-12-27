# Subbiah Interiors — Frontend Redesign Plan

## 1. Visual & Motion Direction
- **Reference Aesthetic:** Editorial luxury layout inspired by the Dribbble reference (`27893156`) and the approved hero composition: full-bleed architectural photography, refined serif + sans-serif hierarchy, generous whitespace, asymmetric editorial grids, floating Midnight Navy quick-navigation dock, and smooth GSAP + ScrollTrigger choreography.
- **Brand Palette (Strict Three-Colour System):**
  - Midnight Navy: `#14213D`
  - Warm Ivory: `#F5F0E8`
  - Champagne Gold: `#C6A477`
- **Primary Animation Library:** `gsap` with `ScrollTrigger` (replacing overlapping animation usage on public pages), wrapped in `gsap.context()` with `prefers-reduced-motion` support.

## 2. Asset Replacement Plan
- Remove outdated template/e-commerce cutouts (`bed.png`, `chair.png`, `cupboard.png`, `table.png`, `window.png`, `p1..p12.jpg`, `about.jpg`, `service.jpg`, `door.jpg`, `door2.jpg`) from `frontend/public/assets/company/`.
- Retain verified company assets: `logo-removebg-preview.png` and `founder.jpg`.
- Introduce 8 cohesive architectural interior & custom furniture photographs under `frontend/public/assets/interiors/` and align `defaultCatalog.ts` + `V2__seed_initial_data.sql` image paths so frontend and backend stay synchronized.

## 3. Page & Component Scope
- **Layout:** Transparent-to-solid sticky Desktop Navbar (with Services dropdown & active gold underline), Mobile-only Bottom Taskbar (`Home`, `Services`, `Projects`, `Contact`), and editorial Footer.
- **Public Pages:** Rebuild Home (cinematic hero + floating dock + editorial division showcase + heritage section + featured portfolio + process + consultation CTA), About Us, Services Hub, Interior Design Services, Furniture Services, Service Details, Projects/Portfolio, Project Details, Contact Us, Get a Quote, Book Consultation, FAQ, Privacy Policy, and Terms & Conditions.
- **Preserved Functionality:** All React Router routes, React Hook Form + Zod validation, Fetch API integrations (`publicApi.ts`, `adminApi.ts`), and Admin Auth + TOTP MFA + Admin Dashboard remain intact.
