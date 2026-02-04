# KG Site - Luxury Abayas Ecommerce

Luxury abayas and modest fashion ecommerce store with admin dashboard.

## Tech Stack

- **Framework:** Next.js 14+ (App Router)
- **Database:** SQLite with Prisma ORM
- **Styling:** Tailwind CSS (with RTL and dark mode support)
- **i18n:** next-intl (AR/EN/FR)
- **Authentication:** Custom session-based (bcrypt)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up the database:
```bash
npm run db:generate
npm run db:push
```

3. Create an admin user (run this in a script or manually via Prisma Studio):
```bash
npm run db:studio
```

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── [locale]/          # Internationalized routes (en, ar, fr)
│   ├── admin/             # Admin dashboard routes
│   └── api/               # API routes
├── components/            # React components
├── lib/                   # Utilities and helpers
│   ├── prisma.ts         # Prisma client instance
│   └── auth.ts           # Authentication utilities
├── messages/              # i18n translation files
├── prisma/                # Prisma schema and migrations
└── architecture/         # SOPs and architecture docs
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:generate` - Generate Prisma Client
- `npm run db:push` - Push schema to database (dev)
- `npm run db:migrate` - Run migrations
- `npm run db:studio` - Open Prisma Studio

## Features

- ✅ Multilingual support (Arabic, English, French)
- ✅ RTL support for Arabic
- ✅ Dark/Light mode
- ✅ Responsive design (mobile-first)
- ✅ Admin authentication
- ✅ Product management
- ✅ Order management
- ✅ Mock checkout

## Environment Variables

Create a `.env` file in the root:

```
DATABASE_URL="file:./prisma/dev.db"
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"
```

## Development Status

**Phase 5: Trigger (Launch Readiness)** - ✅ Complete
- All core features implemented and tested
- Vercel deployment configuration ready
- Environment variables documented
- Admin credentials documented
- Launch checklist prepared

**Status:** 🚀 **LAUNCH-READY**

See deployment documentation:
- `DEPLOYMENT.md` - Vercel deployment guide
- `ENV_VARIABLES.md` - Environment variables reference
- `ADMIN_CREDENTIALS.md` - Admin bootstrap credentials
- `LAUNCH_CHECKLIST.md` - Pre-launch verification checklist
- `TESTING_GUIDE.md` - End-to-end testing guide
