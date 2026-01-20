# F-STORE | Product Requirements Document (PRD)

## Project Overview
F-STORE is a premium, high-performance men's fashion e-commerce platform. It aims to provide a best-in-class user experience with smooth animations, high-speed performance, and a sleek modern aesthetic (Glassmorphism, Dark Mode, Brutalist elements).

---

## Tech Stack
- **Frontend**: Next.js 15 (App Router), TypeScript
- **Styling**: Tailwind CSS, Framer Motion (for animations)
- **Backend/Database**: Supabase (PostgreSQL, Auth, Storage)
- **State Management**: React Context / Hooks
- **Testing**: Jest, React Testing Library

---

## Phase-wise Development Plan

### Phase 1: Foundation & Technical Setup (COMPLETED)
- [x] Next.js 15 project initialization.
- [x] Supabase integration (Auth & Database).
- [x] Global Layout & Navigation (Navbar, Footer).
- [x] Design System Setup (Colors, Typography, Icons).
- [x] Authentication Flow (Login, Signup, JWT handling).

### Phase 2: Product Discovery (COMPLETED)
- [x] Database schema for Products & Categories.
- [x] Product Listing Page with Filtering & Sorting.
- [x] Individual Product Detail Page (PDP).
- [x] Image management via Supabase Storage.
- [x] Skeleton loaders & responsive grids.

### Phase 3: Cart & Checkout (IN PROGRESS)
- [ ] **Cart State Management**: Persistence via LocalStorage and Context.
- [ ] **Cart Drawer**: Side-nav drawer with real-time updates and animations.
- [ ] **Checkout Flow**: 3-step process (Shipping, Payment, Review).
- [ ] **Order Persistence**: Save orders and order items to Supabase.
- [ ] **Animations**: Add-to-cart feedback and transition effects.
- [ ] **Test Cases**: Ensure cart logic and checkout flow reliability.

### Phase 4: User Profile & Orders
- [ ] User Dashboard (My Account).
- [ ] Order History & Status tracking.
- [ ] Address Management.
- [ ] Profile Settings (Avatar, Password change).

### Phase 5: Admin Dashboard
- [ ] Inventory Management (CRUD for products).
- [ ] Sales Analytics (3D Revenue Charts).
- [ ] Order Fulfillment System.
- [ ] Customer Management.

### Phase 6: Polish & Performance
- [ ] SEO Optimization (Metadata, JSON-LD).
- [ ] Image Optimization (Next/Image).
- [ ] Performance Audit (Lighthouse score 90+).
- [ ] Edge function for Email Notifications.

---

## Core Requirements (Phase 3 Details)
1. **Cart Logic**:
   - Prevent adding more than available stock.
   - Synchronize cart across sessions for logged-in users.
   - Smooth slide-in/out animations for the drawer.
2. **Checkout Validation**:
   - Ensure all shipping fields are filled.
   - Validate payment method selection.
3. **Database Security**:
   - Row Level Security (RLS) for orders and cart items.
