# Project Constitution: Schemas, Invariants, Rules

## Core Data Schemas

### ✅ Product Schema
**Status:** Approved

```typescript
{
  id: string (UUID or auto-increment)
  name: string (required, min 1 char, max 200)
  nameAr?: string (optional, Arabic name)
  nameFr?: string (optional, French name)
  description: string (required, min 1 char, max 5000)
  descriptionAr?: string (optional, Arabic description)
  descriptionFr?: string (optional, French description)
  price: number (required, >= 0, stored as integer in cents or as decimal)
  compareAtPrice?: number (optional, for showing discounts)
  sku?: string (optional, product SKU)
  inventory: number (required, >= 0, default 0)
  images: string[] (required, array of image URLs/paths, min 1 image)
  categoryId: string (required, foreign key to Category)
  featured: boolean (default false)
  active: boolean (default true, for soft delete/hiding)
  createdAt: DateTime
  updatedAt: DateTime
}
```

**Validation Rules:**
- `name` is required and must be 1-200 characters
- `price` must be >= 0
- `inventory` must be >= 0
- `images` array must contain at least 1 image URL/path
- `categoryId` must reference an existing Category

**Required Fields:**
- id, name, description, price, inventory, images, categoryId, createdAt, updatedAt

**Optional Fields:**
- nameAr, nameFr, descriptionAr, descriptionFr, compareAtPrice, sku, featured, active

---

### ✅ Category/Collection Schema
**Status:** Approved

```typescript
{
  id: string (UUID or auto-increment)
  name: string (required, min 1 char, max 100)
  nameAr?: string (optional, Arabic name)
  nameFr?: string (optional, French name)
  slug: string (required, unique, URL-safe, min 1 char, max 100)
  description?: string (optional, max 1000)
  descriptionAr?: string (optional, Arabic description)
  descriptionFr?: string (optional, French description)
  image?: string (optional, category image URL/path)
  order: number (default 0, for sorting)
  active: boolean (default true)
  createdAt: DateTime
  updatedAt: DateTime
}
```

**Validation Rules:**
- `name` is required and must be 1-100 characters
- `slug` is required, unique, URL-safe, 1-100 characters
- `slug` must be lowercase, alphanumeric with hyphens only

**Required Fields:**
- id, name, slug, createdAt, updatedAt

**Optional Fields:**
- nameAr, nameFr, description, descriptionAr, descriptionFr, image, order, active

---

### ✅ Admin User Schema
**Status:** Approved

```typescript
{
  id: string (UUID or auto-increment)
  username: string (required, unique, min 3 char, max 50)
  email: string (required, unique, valid email format)
  passwordHash: string (required, bcrypt hashed)
  createdAt: DateTime
  updatedAt: DateTime
  lastLoginAt?: DateTime (optional)
}
```

**Validation Rules:**
- `username` is required, unique, 3-50 characters, alphanumeric + underscore/hyphen
- `email` is required, unique, valid email format
- `passwordHash` is required (never store plain passwords)

**Required Fields:**
- id, username, email, passwordHash, createdAt, updatedAt

**Optional Fields:**
- lastLoginAt

**Security Notes:**
- Passwords must be hashed with bcrypt (minimum 10 rounds)
- Admin routes must check authentication on every request
- Session-based auth (cookies) or JWT tokens

---

### ✅ Cart Schema (Session-Based)
**Status:** Approved

**Note:** Cart can be stored in:
1. **Client-side only** (localStorage/sessionStorage) - simpler, no DB table needed
2. **Database table** (if server-side cart persistence needed)

**Option 1: Client-Side Cart (Recommended for MVP)**
```typescript
// Stored in browser localStorage/sessionStorage
{
  items: [
    {
      productId: string
      productName: string
      productImage: string
      price: number
      quantity: number (>= 1)
    }
  ]
  total: number (calculated)
  updatedAt: DateTime
}
```

**Option 2: Database Cart (If needed)**
```typescript
{
  id: string
  sessionId: string (unique, for guest carts)
  userId?: string (optional, if user accounts added later)
  items: JSON (array of cart items)
  total: number
  createdAt: DateTime
  updatedAt: DateTime
}
```

**Validation Rules:**
- Each cart item must have valid `productId` referencing existing Product
- `quantity` must be >= 1
- `quantity` cannot exceed product `inventory` (if inventory tracking enabled)
- `total` is calculated sum of (item.price * item.quantity)

**Decision:** Start with client-side cart (localStorage), migrate to DB if needed.

---

### ✅ Order Schema
**Status:** Approved

```typescript
{
  id: string (UUID or auto-increment)
  orderNumber: string (required, unique, human-readable, e.g., "ORD-2024-001")
  status: string (required, enum: "pending" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled")
  items: JSON (required, array of order items)
  // Order item structure:
  // {
  //   productId: string
  //   productName: string
  //   productImage: string
  //   price: number (price at time of order)
  //   quantity: number
  //   subtotal: number
  // }
  subtotal: number (required, sum of items before tax/shipping)
  tax?: number (optional)
  shipping?: number (optional)
  total: number (required, subtotal + tax + shipping)
  customerInfo: JSON (required)
  // Customer info structure:
  // {
  //   firstName: string
  //   lastName: string
  //   email: string
  //   phone?: string
  //   address: {
  //     street: string
  //     city: string
  //     state?: string
  //     zipCode: string
  //     country: string
  //   }
  // }
  notes?: string (optional, customer notes)
  createdAt: DateTime
  updatedAt: DateTime
}
```

**Validation Rules:**
- `orderNumber` is required, unique, auto-generated
- `status` must be one of the defined enum values
- `items` must be non-empty array
- `total` must be >= 0
- `customerInfo.email` must be valid email format
- All customer info fields (firstName, lastName, email, address) are required

**Required Fields:**
- id, orderNumber, status, items, subtotal, total, customerInfo, createdAt, updatedAt

**Optional Fields:**
- tax, shipping, notes

---

## Invariants

1. **Product-Category Relationship:** Every Product must belong to exactly one Category. Categories can be deleted only if no Products reference them (or cascade delete).

2. **Price Integrity:** Product prices are stored as numbers. For currency display, format based on locale (AR/EN/FR).

3. **Inventory Tracking:** When a product's `inventory` reaches 0, it should be marked as out of stock in the storefront (but still visible if `active: true`).

4. **Order Immutability:** Once an Order is created, its `items` and `total` should not change. Status can be updated, but order details are historical.

5. **Admin Authentication:** All admin routes (except login) require valid authentication. Unauthenticated requests return 401/403.

6. **Multilingual Content:** If a product/category has translations (nameAr, nameFr), display the appropriate one based on user's selected language. Fallback to base `name` if translation missing.

7. **Image Requirements:** Product images must be valid URLs or file paths. At least one image is required per product.

---

## Business Rules

1. **Product Visibility:** Products with `active: false` do not appear on storefront, but remain in database for admin viewing.

2. **Featured Products:** Products with `featured: true` can be highlighted on Home page.

3. **Category Display:** Categories with `active: false` do not appear in navigation, but existing products in those categories remain accessible via direct links.

4. **Order Status Flow:** Orders progress: `pending` → `confirmed` → `processing` → `shipped` → `delivered`. `cancelled` is terminal.

5. **Mock Checkout:** In mock checkout, no actual payment is processed. Order is created with status `pending` or `confirmed`.

6. **Cart Persistence:** Cart persists in browser localStorage until checkout or manual clear. Cart is cleared after successful order placement.

7. **Inventory Check:** During checkout, validate that all cart items have sufficient inventory. If not, show error and prevent order.

---

## Validation Rules Summary

### Product
- name: required, 1-200 chars
- description: required, 1-5000 chars
- price: required, >= 0
- inventory: required, >= 0
- images: required, array with min 1 item
- categoryId: required, must exist

### Category
- name: required, 1-100 chars
- slug: required, unique, URL-safe, 1-100 chars

### Admin
- username: required, unique, 3-50 chars
- email: required, unique, valid email
- password: required (hashed), min 8 chars (before hashing)

### Order
- orderNumber: required, unique, auto-generated
- status: required, enum value
- items: required, non-empty array
- total: required, >= 0
- customerInfo: required, valid structure with email

---

## Success Criteria

### Storefront Flow
- **Browse → Add to Cart → Checkout:**
  - User can browse products on Home/Collection pages
  - User can view product details
  - User can add product to cart (cart updates immediately)
  - User can view cart with all items and correct total
  - User can proceed to checkout
  - User can fill checkout form (validation works)
  - User can place order (order saved to DB)
  - User sees order confirmation page with order number
  - Order appears in admin dashboard

### Admin Flow
- **Login → Create Product → Product Appears in Store:**
  - Admin can login with username/email + password
  - Admin sees dashboard after login
  - Admin can navigate to Products page
  - Admin can create new product (form validation works)
  - Admin can upload product images
  - Admin can select category
  - Admin saves product (product saved to DB)
  - Admin can view product in storefront (product appears immediately)
  - Product displays correctly with images, price, description

---

## Multilingual Support Rules

1. **Language Detection:** Detect user language from browser settings or URL param (e.g., `/ar`, `/en`, `/fr`)

2. **RTL Support:** When language is Arabic (`ar`), apply RTL layout (dir="rtl", text-align: right, etc.)

3. **Content Fallback:** If translation missing (e.g., `nameAr` is null), fallback to base field (`name`)

4. **URL Structure:** Support language prefixes: `/ar/products`, `/en/products`, `/fr/products` or use subdomain/cookie

5. **Language Switcher:** Provide language switcher in header/footer

---

## Dark/Light Mode Rules

1. **Theme Persistence:** Store user's theme preference in localStorage

2. **System Preference:** On first visit, detect system preference (prefers-color-scheme)

3. **Theme Toggle:** Provide toggle button in header/navigation

4. **Consistent Application:** Theme applies to all pages (storefront + admin)

5. **Accessibility:** Ensure sufficient contrast in both themes (WCAG AA minimum)

---

## Notes

- All schema changes must be approved before implementation
- Validation rules must be enforced at both API and database levels
- No fields added "because it seems useful" without approval
- SQLite is sufficient for launch; migration to PostgreSQL can be considered later if needed
- Mock checkout means no payment gateway integration; orders are stored as-is
- Admin is single-user system (no multi-role/permissions needed for MVP)