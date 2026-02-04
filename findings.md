# Findings: Constraints, Decisions, Edge Cases, Gotchas

## Constraints

1. **Database:** SQLite only (no PostgreSQL for MVP)
2. **Payments:** Mock checkout only (no Stripe integration yet)
3. **Admin:** Single admin user (no multi-role system)
4. **Deployment:** Vercel/Netlify (frontend-first, serverless-friendly)
5. **Multilingual:** Must support AR/EN/FR with RTL for Arabic
6. **Theme:** Must support Dark/Light mode

## Decisions

### Discovery Phase
- **Status:** ✅ Complete
- **Decision Owner:** User
- **Date:** 2024-02-04

**Key Decisions:**
1. **North Star:** Sell luxury abayas and modest fashion products online with full e-commerce checkout and order tracking
2. **Storefront Pages:** Home, About, Collection, Product Detail, Lookbook, Cart, Checkout, Order Confirmation, Contacts
3. **Admin Capabilities:** Product CRUD, Image uploads, Price management, Category management, Order viewing, Basic stats
4. **Database:** SQLite (simple, fast, sufficient for launch)
5. **Auth:** Email/username + password (no OAuth, no magic links)
6. **Payments:** Mock checkout (no real payment processing)
7. **Deployment:** Vercel or Netlify

### Technical Stack Decisions
- **Framework:** Next.js 14+ (App Router) - chosen for Vercel compatibility and React ecosystem
- **Database ORM:** Prisma (type-safe, excellent migrations, SQLite support)
- **Styling:** Tailwind CSS (responsive, dark mode, RTL support via plugins)
- **i18n:** next-intl (Next.js optimized, RTL support)
- **Auth:** Custom session-based auth or NextAuth.js (TBD during implementation)
- **Image Storage:** Local filesystem for MVP (can migrate to cloud later)

### Schema Decisions
- **Cart:** Client-side (localStorage) for MVP - simpler, no DB table needed initially
- **Order Status:** Enum with values: pending, confirmed, processing, shipped, delivered, cancelled
- **Multilingual Fields:** Optional translation fields (nameAr, nameFr, etc.) with fallback to base field
- **Product Images:** Array of strings (URLs/paths) - minimum 1 image required

## Edge Cases

_To be documented during implementation._

**Known Edge Cases to Handle:**
1. User adds product to cart, then admin reduces inventory below cart quantity
2. User has items in cart, then admin deactivates a product
3. Category deleted but products still reference it (cascade or prevent deletion?)
4. Order placed but product becomes inactive before fulfillment
5. Multiple images uploaded but one fails
6. Language switched mid-session (cart, navigation state)
7. Dark mode preference changes mid-session

## Gotchas

_To be documented as encountered._

**Potential Gotchas:**
1. SQLite on Vercel/Netlify may require special handling (read-only filesystem in serverless)
2. RTL layout may break some Tailwind classes (need RTL-aware utilities)
3. Image uploads in serverless may need cloud storage (local filesystem not persistent)
4. Session management in serverless (stateless) requires cookie/JWT approach

## Technical Decisions

### Database
- **Choice:** SQLite with Prisma ORM
- **Rationale:** Simple, file-based, no server setup needed, sufficient for MVP
- **Migration Path:** Can migrate to PostgreSQL later if needed (Prisma supports both)

### Authentication
- **Choice:** Session-based auth (cookies) or NextAuth.js
- **Rationale:** Simple for single admin, no OAuth complexity needed
- **Implementation:** TBD - will decide during Phase 2 (Link)

### Image Handling
- **Choice:** Local filesystem for MVP
- **Rationale:** Simplest for development
- **Migration Path:** Can move to cloud storage (S3, Cloudinary) later if needed
- **Note:** May need adjustment for Vercel/Netlify deployment (serverless filesystem limitations)

### Cart Implementation
- **Choice:** Client-side (localStorage) for MVP
- **Rationale:** No database table needed, simpler implementation
- **Migration Path:** Can add server-side cart table if user accounts added later

### Multilingual Strategy
- **Choice:** Database fields with optional translations (nameAr, nameFr)
- **Rationale:** Simple, no separate translation tables needed for MVP
- **Alternative Considered:** i18n JSON files (rejected - need per-product translations)
