# Admin Bootstrap Credentials

## Default Admin Account

After running the database seed script (`/api/seed`), the following admin account is created:

### Credentials

- **Username**: `admin`
- **Email**: `admin@example.com`
- **Password**: `admin123`

### Login URL

- **Development**: `http://localhost:3000/admin/login`
- **Production**: `https://yourdomain.com/admin/login`

## ⚠️ Security Warning

**These are default credentials for initial setup only.**

**You MUST change these credentials immediately after first login!**

## Changing Admin Credentials

### Option 1: Update via Database (Recommended)

1. Connect to your database (Prisma Studio or direct access)
2. Find the `Admin` table
3. Update the admin user:
   - Change `username` if needed
   - Change `email` if needed
   - Update `passwordHash` using bcrypt

### Option 2: Create New Admin via API

You can create a new admin user by calling the seed endpoint with custom credentials, or by directly inserting into the database.

### Option 3: Manual Database Update

```sql
-- Example SQL (adjust for your database)
-- First, generate a new password hash using bcrypt
-- Then update the admin record

UPDATE Admin 
SET 
  passwordHash = '<new-bcrypt-hash>',
  email = '<new-email>',
  username = '<new-username>'
WHERE username = 'admin';
```

## Creating Additional Admin Users

Currently, the system supports a single admin user. To add more admin users:

1. **Via Database**:
   ```sql
   INSERT INTO Admin (id, username, email, passwordHash, createdAt, updatedAt)
   VALUES (
     '<uuid>',
     '<username>',
     '<email>',
     '<bcrypt-hash>',
     datetime('now'),
     datetime('now')
   );
   ```

2. **Via Seed Script** (modify `/api/seed`):
   - Add additional admin users to the seed data
   - Run seed endpoint again (note: this will recreate all data)

## Password Requirements

- Minimum length: 8 characters (recommended: 12+)
- Use a mix of uppercase, lowercase, numbers, and symbols
- Avoid common words or patterns
- Use a password manager for secure storage

## Resetting Forgotten Password

If you forget the admin password:

1. **Option 1**: Reset via database (update `passwordHash` directly)
2. **Option 2**: Re-run seed script (⚠️ This will reset all data)
3. **Option 3**: Create a password reset endpoint (not currently implemented)

## Session Management

- Admin sessions use JWT tokens stored in HTTP-only cookies
- Session duration: 7 days (configurable in `lib/session.ts`)
- Sessions are validated on each admin API request
- Logout clears the session cookie

## Security Best Practices

1. ✅ Change default credentials immediately
2. ✅ Use strong, unique passwords
3. ✅ Enable HTTPS in production
4. ✅ Regularly review admin access logs
5. ✅ Limit admin access to trusted IPs (if possible)
6. ✅ Monitor for suspicious activity
7. ✅ Keep dependencies updated
8. ✅ Use environment variables for secrets

## Troubleshooting

### Cannot Login

- Verify credentials are correct (case-sensitive)
- Check that admin user exists in database
- Verify `JWT_SECRET` environment variable is set
- Check browser console for errors
- Verify cookies are enabled in browser

### Session Expired

- Clear browser cookies
- Log in again
- Check `JWT_SECRET` hasn't changed (would invalidate all sessions)

### Database Connection Issues

- Verify `DATABASE_URL` is correct
- Check database file exists (for SQLite)
- Ensure database is accessible

## Support

For issues with admin access:
1. Check application logs
2. Verify environment variables
3. Review database state
4. Check Vercel function logs (if deployed)
