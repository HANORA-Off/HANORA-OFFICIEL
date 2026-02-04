# Deployment Guide

## Vercel Deployment

This project is configured for deployment on Vercel (Free plan).

### Prerequisites

1. **Vercel Account**: Sign up at [vercel.com](https://vercel.com)
2. **Git Repository**: Push your code to GitHub, GitLab, or Bitbucket
3. **Vercel CLI** (optional): `npm i -g vercel`

### Environment Variables

Configure the following environment variables in your Vercel project settings:

#### Required Variables

- **`DATABASE_URL`**: SQLite database connection string
  - For local development: `file:./prisma/dev.db`
  - For Vercel: Use Vercel's file system or a cloud database
  - **Note**: SQLite on Vercel's serverless functions has limitations. Consider migrating to PostgreSQL for production.

- **`JWT_SECRET`**: Secret key for JWT token signing (admin sessions)
  - Generate a secure random string: `openssl rand -base64 32`
  - Minimum 32 characters recommended

#### Optional Variables

- **`NEXT_PUBLIC_BASE_URL`**: Your production URL (e.g., `https://yourdomain.com`)
  - Used for generating absolute URLs
  - Defaults to `http://localhost:3000` in development

### Deployment Steps

#### Option 1: Vercel Dashboard (Recommended)

1. Go to [vercel.com/new](https://vercel.com/new)
2. Import your Git repository
3. Configure project:
   - **Framework Preset**: Next.js
   - **Root Directory**: `.` (or leave default)
   - **Build Command**: `npm run db:generate && npm run build`
   - **Output Directory**: `.next` (default)
   - **Install Command**: `npm install`
4. Add environment variables (see above)
5. Click **Deploy**

#### Option 2: Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Login to Vercel
vercel login

# Deploy (follow prompts)
vercel

# Deploy to production
vercel --prod
```

### Post-Deployment Setup

#### 1. Initialize Database

After first deployment, you need to initialize the database:

1. **Option A: Use API Route** (Recommended for SQLite)
   - Visit: `https://yourdomain.com/api/seed`
   - This creates the database schema and seeds initial data
   - **Note**: This only works if your database file is writable

2. **Option B: Use Prisma Migrate** (Recommended for PostgreSQL)
   ```bash
   # Connect to your Vercel deployment
   vercel env pull .env.local
   
   # Run migrations
   npx prisma migrate deploy
   ```

#### 2. Create Admin User

After seeding, the default admin credentials are:

- **Username**: `admin`
- **Email**: `admin@example.com`
- **Password**: `admin123`

**⚠️ IMPORTANT**: Change these credentials immediately after first login!

To create a new admin user manually:

1. Log in to admin dashboard: `https://yourdomain.com/admin/login`
2. Use default credentials
3. Go to admin settings (if available) or update directly in database

### Database Considerations

#### SQLite Limitations on Vercel

SQLite on Vercel's serverless functions has limitations:
- File system is read-only in most cases
- Database file may not persist between deployments
- Not recommended for production

#### Recommended: Migrate to PostgreSQL

For production, consider migrating to PostgreSQL:

1. **Use Vercel Postgres** (Free tier available):
   ```bash
   vercel postgres create
   ```

2. **Update Prisma Schema**:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```

3. **Run Migrations**:
   ```bash
   npx prisma migrate deploy
   ```

### Build Configuration

The project uses:
- **Next.js 16** with App Router
- **Prisma ORM** for database
- **Tailwind CSS v4** for styling
- **next-intl** for internationalization

Build command: `npm run db:generate && npm run build`

This ensures Prisma Client is generated before the build.

### Troubleshooting

#### Build Fails with Turbopack Error

If you encounter Turbopack errors during build:
- Vercel's build environment should handle this automatically
- If issues persist, ensure Prisma Client is generated before build
- Check that all dependencies are listed in `package.json`

#### Database Connection Issues

- Verify `DATABASE_URL` is set correctly in Vercel environment variables
- For SQLite: Ensure file path is correct and writable
- For PostgreSQL: Verify connection string format

#### Admin Login Not Working

- Verify `JWT_SECRET` is set in environment variables
- Check that admin user exists in database
- Ensure cookies are enabled in browser

### Monitoring

- **Vercel Dashboard**: Monitor deployments, logs, and analytics
- **Function Logs**: Check serverless function execution logs
- **Database**: Monitor database size and performance

### Custom Domain

1. Go to Vercel project settings
2. Navigate to **Domains**
3. Add your custom domain
4. Update DNS records as instructed
5. Update `NEXT_PUBLIC_BASE_URL` environment variable

### Security Checklist

- [ ] Change default admin credentials
- [ ] Use strong `JWT_SECRET` (32+ characters)
- [ ] Enable HTTPS (automatic on Vercel)
- [ ] Review and restrict admin API routes
- [ ] Consider rate limiting for API routes
- [ ] Regularly update dependencies
- [ ] Use environment variables for all secrets

### Support

- **Vercel Docs**: [vercel.com/docs](https://vercel.com/docs)
- **Next.js Docs**: [nextjs.org/docs](https://nextjs.org/docs)
- **Prisma Docs**: [prisma.io/docs](https://www.prisma.io/docs)
