# Logistics & Delivery Route Dispatch Console

A single-page React application built with TypeScript, Material UI (MUI), Redux Toolkit (RTK), and Firebase Authentication. It models a last-mile delivery dispatch workflow connecting two operational roles: **Dispatch Manager (Admin)** and **Delivery Driver (Normal User / Driver)**.

## Live Demo & Repository

- **Live Preview:** https://abss-frontend-assignment.vercel.app
- **GitHub Repository:** https://github.com/Nashiuz-Zaman/abss-frontend-assignment

---

## Features & Capabilities

### 1. Authentication & Role-Based Routing (`/login`)
- **Firebase Authentication:** Email/Password sign-in with robust validation, loading indicators, and error alert feedback.
- **One-Click Demo Helpers:** Instant "Fill Demo Credentials" buttons on the login screen for both Admin and Driver roles.
- **Strict Role-Based Access Control (RBAC):** Automatic redirection upon login (`/admin` for dispatch managers, `/workspace` for delivery drivers).
- **Strict Route Guards:** Unauthenticated visitors trying to access protected routes are redirected to `/login`, and normal users attempting to access `/admin` are redirected to `/workspace`.
- **Role Switching:** Global AppBar logout action allowing reviewers to easily switch between accounts to observe live state synchronization.

### 2. Delivery Driver Workspace (`/workspace`)
- **Live Route Summary KPIs:** Assigned Stops Count, Completed Deliveries, and Remaining Cash-on-Delivery (COD) to collect.
- **Interactive Route Sequencing:** Drag-and-drop stop reordering (`@dnd-kit`) dynamically updating `routeOrder` indices in Redux.
- **Expandable Parcel Manifests:** Expandable stop cards (`Collapse`) revealing nested DummyJSON cart products (item title, quantity, subtotal).
- **Delivery Execution Actions:** Mark stops as `Delivered` or `Failed`. Reporting a failure opens an MUI modal prompting for a failure reason/note saved to Redux.

### 3. Dispatch Manager Console (`/admin`)
- **Split-Screen Dispatch Board:** Drag-and-drop assignment panel (`@dnd-kit`) with an **Unassigned Shipments Pool** and **Active Driver Queue**. Dragging a shipment assigns it (`Out for Delivery`) so it instantly appears on the driver's workspace.
- **High-Density Master Shipment Table:** Operational table featuring 9 columns: *Tracking ID, Recipient, Full Street Address, City/Postal Code, Manifest Items Summary, COD Total, Priority, Status, and Actions*.
- **Table Overflow & Layout Discipline:** Horizontal scrolling (`TableContainer`), sticky/pinned key columns (Tracking ID on left, Actions on right), text truncation (`noWrap`) with MUI Tooltips/Popovers.
- **Search, Multi-Filter & Inline Editing:** Instant search (by Tracking ID or Recipient) alongside MUI Select filters for Status, Priority, and City, plus inline editing of shipment Priority and Status directly within the table.

---

## Tech Stack & Architecture

- **Core Framework:** React 18 / 19, TypeScript, Vite
- **UI Library:** Material UI (`@mui/material`, `@mui/icons-material`), Emotion
- **Drag and Drop:** `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`
- **State Management:** Redux Toolkit (RTK) with `localStorage` persistence
- **Authentication:** Firebase Auth (`firebase`)
- **Data Source:** DummyJSON REST API (`/users?limit=25`, `/carts?limit=20`)
- **Architecture:** Feature-Sliced Design (FSD 2.1) (`app`, `pages`, `features`, `entities`, `shared`)

---

## Project Structure

```text
src/
├── app/                  # App-level setup (store, theme, router)
├── pages/                # Page components (login, workspace, admin)
├── features/             # Feature-specific modules (driver route list, auth forms)
├── entities/             # Domain business logic (shipment slice/selectors, auth slice)
└── shared/               # Reusable components, API clients, Firebase config
```

---

## Local Setup & Installation

### 1. Prerequisites
- Node.js (v18+ recommended)
- npm, pnpm, or yarn

### 2. Clone and Install Dependencies
```bash
git clone https://github.com/Nashiuz-Zaman/abss-frontend-assignment.git
cd abss-frontend-assignment
npm install
```

### 3. Environment Variables Configuration
Create a `.env` file in the root directory based on the template below:

```env
VITE_FIREBASE_API_KEY=your_firebase_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain_here
VITE_FIREBASE_PROJECT_ID=your_firebase_project_id_here
VITE_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket_here
VITE_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id_here
VITE_FIREBASE_APP_ID=your_firebase_app_id_here
```

### 4. Test Credentials
Use the following credentials in your Firebase Auth project (or click the one-click demo helpers on the login screen):

- **Dispatch Manager (Admin):**
  - **Email:** `admin@dispatch.demo`
  - **Password:** `password123`
  - **Route:** `/admin`

- **Delivery Driver (Normal User):**
  - **Email:** `driver@dispatch.demo`
  - **Password:** `password123`
  - **Route:** `/workspace`

### 5. Running the Application
```bash
# Start development server
npm run dev

# Run type check
npm run typecheck

# Run linter
npm run lint

# Build for production
npm run build
```
