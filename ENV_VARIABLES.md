# Environment Variables Reference

This document lists all environment variables used in the project.

## Required Variables

### `DATABASE_URL`
- **Type**: String
- **Required**: Yes
- **Description**: Database connection string
- **Local Development**: `file:./prisma/dev.db`
- **Production**: PostgreSQL connection string or writable SQLite path
- **Example**: 
  - SQLite: `file:./prisma/prod.db`
  - PostgreSQL: `postgresql://user:password@host:5432/database?schema=public`

### `JWT_SECRET`
- **Type**: String
- **Required**: Yes
- **Description**: Secret key for signing JWT tokens (admin authentication)
- **Security**: Must be at least 32 characters, use cryptographically secure random string
- **Generation**: 
  ```bash
  # Linux/Mac
  openssl rand -base64 32
  
  # Windows PowerShell
  -join ((48..57) + (65..90) + (97..122) | Get-Random -Count 32 | % {[char]$_})
  ```
- **Example**: `a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6`

## Optional Variables

### `NEXT_PUBLIC_BASE_URL`
- **Type**: String
- **Required**: No
- **Description**: Base URL of the application (used for generating absolute URLs)
- **Default**: `http://localhost:3000` (development)
- **Production Example**: `https://yourdomain.com`
- **Note**: Must start with `http://` or `https://`

## Environment-Specific Configuration

### Development (.env.local)
```env
DATABASE_URL=file:./prisma/dev.db
JWT_SECRET=dev-secret-key-change-in-production-min-32-chars
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### Production (Vercel Environment Variables)
```env
DATABASE_URL=postgresql://user:password@host:5432/database
JWT_SECRET=<generate-strong-secret-32-chars-min>
NEXT_PUBLIC_BASE_URL=https://yourdomain.com
```

## Setting Environment Variables

### Local Development

1. Create `.env.local` file in project root:
   ```bash
   cp .env.example .env.local
   ```

2. Edit `.env.local` with your values

3. Restart development server:
   ```bash
   npm run dev
   ```

### Vercel Deployment

1. Go to Vercel Dashboard → Your Project → Settings → Environment Variables

2. Add each variable:
   - **Name**: Variable name (e.g., `DATABASE_URL`)
   - **Value**: Variable value
   - **Environment**: Select environments (Production, Preview, Development)

3. Redeploy after adding variables

### Vercel CLI

```bash
# Set environment variable
vercel env add DATABASE_URL

# List environment variables
vercel env ls

# Pull environment variables to local file
vercel env pull .env.local
```

## Security Best Practices

1. **Never commit `.env.local` or `.env` files** to Git
2. **Use strong secrets** for `JWT_SECRET` (32+ characters)
3. **Rotate secrets** periodically in production
4. **Use different secrets** for development and production
5. **Restrict access** to environment variables in Vercel
6. **Review variables** before each deployment

## Validation

The application validates environment variables at startup:

- `DATABASE_URL`: Must be a valid connection string
- `JWT_SECRET`: Must be at least 32 characters (checked at runtime)

If validation fails, the application will log an error and may fail to start.

## Troubleshooting

### Variable Not Found

- Check variable name spelling (case-sensitive)
- Verify variable is set in correct environment
- Restart development server after adding variables
- Redeploy on Vercel after adding variables

### Database Connection Issues

- Verify `DATABASE_URL` format is correct
- Check database server is accessible
- Ensure credentials are correct

### Authentication Issues

- Verify `JWT_SECRET` is set and consistent
- Check secret is at least 32 characters
- Ensure same secret is used across all instances
