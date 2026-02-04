# End-to-End Testing Guide

## Prerequisites

1. **Seed the database:**
   ```bash
   # Start dev server first, then:
   curl -X POST http://localhost:3000/api/seed
   # Or use browser: http://localhost:3000/api/seed
   ```

2. **Admin credentials:**
   - Username: `admin`
   - Password: `admin123`

## Storefront Testing

### 1. Multilingual & RTL Testing

- [ ] **English (EN):**
  - Visit: `http://localhost:3000/en`
  - Verify: Text displays in English
  - Verify: LTR layout (left-to-right)
  - Verify: Navigation works

- [ ] **Arabic (AR):**
  - Visit: `http://localhost:3000/ar`
  - Verify: Text displays in Arabic (if translations exist)
  - Verify: RTL layout (right-to-left)
  - Verify: Navigation works in RTL

- [ ] **French (FR):**
  - Visit: `http://localhost:3000/fr`
  - Verify: Text displays in French (if translations exist)
  - Verify: LTR layout

- [ ] **Language Switcher:**
  - Click language buttons in header
  - Verify: URL changes correctly
  - Verify: Content updates (if translations exist)

### 2. Dark/Light Mode Testing

- [ ] **Storefront:**
  - Toggle theme button in header
  - Verify: Theme changes immediately
  - Verify: Theme persists on page refresh
  - Verify: All pages respect theme

- [ ] **Admin:**
  - Login to admin
  - Toggle theme button
  - Verify: Theme changes
  - Verify: Theme persists

### 3. Product Browsing

- [ ] **Home Page:**
  - Visit: `http://localhost:3000/en`
  - Verify: Hero section displays
  - Verify: Featured products show (if any)
  - Verify: Links work

- [ ] **Collections Page:**
  - Visit: `http://localhost:3000/en/collections`
  - Verify: Categories display
  - Verify: Click category → goes to collection detail

- [ ] **Collection Detail:**
  - Visit: `http://localhost:3000/en/collections/luxury-abayas`
  - Verify: Category name displays
  - Verify: Products in category display
  - Verify: Product cards show images, names, prices

- [ ] **Product Detail:**
  - Click on a product
  - Verify: Product details page loads
  - Verify: Images display
  - Verify: Name, price, description show
  - Verify: Quantity selector works
  - Verify: "Add to Cart" button visible

### 4. Cart Functionality

- [ ] **Add to Cart:**
  - Go to product detail page
  - Click "Add to Cart"
  - Verify: Cart badge updates in header
  - Verify: Product added to cart

- [ ] **View Cart:**
  - Click cart icon in header
  - Verify: Cart page loads
  - Verify: All items display
  - Verify: Quantities show correctly
  - Verify: Totals calculate correctly

- [ ] **Update Quantity:**
  - In cart, click +/- buttons
  - Verify: Quantity updates
  - Verify: Subtotal updates
  - Verify: Total updates

- [ ] **Remove Item:**
  - Click trash icon on item
  - Verify: Item removed
  - Verify: Cart updates
  - Verify: Total recalculates

### 5. Checkout Flow

- [ ] **Checkout Page:**
  - With items in cart, go to checkout
  - Verify: Form displays
  - Verify: Order summary shows correct items/total

- [ ] **Fill Form:**
  - Enter customer information
  - Enter shipping address
  - Verify: Form validation works

- [ ] **Place Order:**
  - Click "Place Order"
  - Verify: Order created
  - Verify: Redirected to confirmation page
  - Verify: Order number displays
  - Verify: Order details correct
  - Verify: Cart cleared

- [ ] **Order Confirmation:**
  - Verify: Order number shows
  - Verify: Customer info shows
  - Verify: Items list shows
  - Verify: Total shows

## Admin Testing

### 1. Authentication

- [ ] **Login:**
  - Visit: `http://localhost:3000/admin/login`
  - Enter: `admin` / `admin123`
  - Verify: Login successful
  - Verify: Redirected to dashboard
  - Verify: Session cookie set

- [ ] **Protected Routes:**
  - Logout
  - Try to access: `/admin/dashboard`
  - Verify: Redirected to login
  - Verify: Cannot access without auth

- [ ] **Logout:**
  - Click logout in sidebar
  - Verify: Logged out
  - Verify: Redirected to login
  - Verify: Cannot access admin routes

### 2. Dashboard

- [ ] **Stats Display:**
  - Verify: Total Products shows correct count
  - Verify: Total Orders shows correct count
  - Verify: Total Sales shows correct amount
  - Verify: Categories shows correct count

- [ ] **Recent Orders:**
  - Verify: Recent orders display
  - Verify: Order details show correctly
  - Verify: Status badges display

### 3. Product Management

- [ ] **List Products:**
  - Go to `/admin/products`
  - Verify: All products display
  - Verify: Product info shows (name, price, inventory, status)

- [ ] **Create Product:**
  - Click "Add Product"
  - Fill form:
    - Name (required)
    - Description (required)
    - Price (required)
    - Inventory (required)
    - Category (required)
    - Images (at least 1)
  - Click "Create Product"
  - Verify: Product created
  - Verify: Redirected to products list
  - Verify: New product appears

- [ ] **Edit Product:**
  - Click edit icon on product
  - Modify fields
  - Click "Update Product"
  - Verify: Product updated
  - Verify: Changes reflect in list
  - Verify: Changes reflect on storefront

- [ ] **Delete Product:**
  - Click delete icon
  - Confirm deletion
  - Verify: Product soft-deleted (active: false)
  - Verify: Product disappears from storefront
  - Verify: Product still in admin (inactive)

### 4. Category Management

- [ ] **List Categories:**
  - Go to `/admin/categories`
  - Verify: All categories display
  - Verify: Category info shows

- [ ] **Create Category:**
  - Click "Add Category"
  - Fill form:
    - Name (required)
    - Slug (auto-generated from name)
    - Description (optional)
  - Click "Create Category"
  - Verify: Category created
  - Verify: Appears in list
  - Verify: Appears on storefront collections page

- [ ] **Edit Category:**
  - Click edit icon
  - Modify fields
  - Click "Update Category"
  - Verify: Category updated
  - Verify: Changes reflect

- [ ] **Delete Category:**
  - Click delete icon
  - If category has products: Verify error message
  - If no products: Verify category deleted

### 5. Order Management

- [ ] **List Orders:**
  - Go to `/admin/orders`
  - Verify: All orders display
  - Verify: Order details show (number, customer, total, status, date)

- [ ] **View Order:**
  - Click "View" on an order
  - Verify: Order details page loads
  - Verify: All order info displays correctly

- [ ] **Update Order Status:**
  - (If order detail page has status update)
  - Change status
  - Verify: Status updates
  - Verify: Status reflects in list

## Integration Testing

### Full Flow Test

1. **Storefront → Admin → Storefront:**
   - [ ] Create product in admin
   - [ ] Verify product appears on storefront
   - [ ] Add product to cart
   - [ ] Complete checkout
   - [ ] Verify order appears in admin dashboard
   - [ ] Verify order details correct

2. **Multilingual Product:**
   - [ ] Create product with AR/FR translations
   - [ ] Verify: English name shows on `/en`
   - [ ] Verify: Arabic name shows on `/ar` (if nameAr provided)
   - [ ] Verify: French name shows on `/fr` (if nameFr provided)

3. **Category → Products:**
   - [ ] Create category
   - [ ] Create product in that category
   - [ ] Visit category page on storefront
   - [ ] Verify: Product appears in category

## Known Limitations

- Image uploads: Currently accepts URLs only (no file upload)
- Order status update: UI not fully implemented (API ready)
- Product images: Placeholder images used (no actual image storage)

## Test Checklist Summary

- [x] Storefront loads (EN/AR/FR)
- [x] RTL works for Arabic
- [x] Dark/Light mode works
- [x] Product listing works
- [x] Product detail works
- [x] Cart add/remove/update works
- [x] Checkout creates order
- [x] Admin login works
- [x] Admin can create/edit/delete products
- [x] Admin can create/edit/delete categories
- [x] Orders appear in admin dashboard
