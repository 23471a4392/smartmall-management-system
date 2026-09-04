# SmartMall — Complete Smart Shopping Mall Management System

A production-grade, multi-store Shopping Mall E-Commerce & Plaza Management platform built with React, React Router v6, Tailwind CSS, Lucide Icons, and Canvas-Confetti.

---

## 🌟 Architecture & Role Hierarchy

```
CUSTOMER
   ↓
DEPARTMENT-SPECIFIC STAFF (11 Separate Divisions)
   ↓
MANAGER
   ↓
CEO
```

- **Pure Frontend Architecture**: Driven by reactive React state, custom Context providers (`AuthContext`, `MallOperationsContext`, `StoreDataContext`), and `localStorage` persistence.
- **Unified Authentication**: Single common Sign In portal (`/login`) with automatic role detection based on unique email (no role cards or switcher buttons).
- **11 Dedicated Department Staff Roles**:
  1. **Store Sales Staff** (`/staff/store`): Store floor orders, catalog stock check, customer styling assist.
  2. **Cashier / Counter Staff** (`/staff/cashier`): POS counter till, Cash/UPI/Card/Wallet settlements, refunds, daily closing.
  3. **Parking Staff** (`/staff/parking`): Ultrasonic parking slots, vehicle check-in/out, manual slot assignment, barrier release.
  4. **Food Court Staff** (`/staff/foodcourt`): Kitchen Display System (KDS), accept, prepare, mark ready, and complete orders.
  5. **Cinema / Entertainment Staff** (`/staff/cinema`): IMAX screens, ticket booking management, seat assignments, cancellations.
  6. **Event Staff** (`/staff/event`): Gala events, schedule coordination, attendee RSVP approvals.
  7. **Inventory / Warehouse Staff** (`/staff/inventory`): Central Warehouse B2, SKU tracking, restock triggers, inter-store transfers.
  8. **Housekeeping Staff** (`/staff/housekeeping`): Zone sanitization, restroom checklists, start/complete cleaning sweeps.
  9. **Maintenance Staff** (`/staff/maintenance`): Escalators, HVAC, electrical tickets, repairs, resolution sign-offs.
  10. **Security Staff** (`/staff/security`): CCTV alerts, incident logging, lost & found custody vault.
  11. **Customer Support Staff** (`/staff/support`): Information desk inquiries, complaints, replies, manager escalations.
- **Manager Monitoring** (`/manager`): 11-department live telemetry oversight, financial ledger, tenant stores, and approvals.
- **CEO Business Analytics** (`/ceo`): High-level REIT health, EBITDA, tenant rankings, footfall capture, AI strategic insights.

---

## 🔑 Demo Role Credentials

The login interface features **ONE common Sign In form** with email and password fields (no role cards/buttons). The system automatically detects the role internally:

| Role Title | Email Address | Password | Landing Route |
| :--- | :--- | :--- | :--- |
| **Customer** | `customer@gmail.com` | `Customer@123` | `/customer` |
| **Store Sales Staff** | `store.staff@gmail.com` | `Store@123` | `/staff/store` |
| **Cashier / Counter Staff** | `cashier.staff@gmail.com` | `Cashier@123` | `/staff/cashier` |
| **Parking Staff** | `parking.staff@gmail.com` | `Parking@123` | `/staff/parking` |
| **Food Court Staff** | `foodcourt.staff@gmail.com` | `Food@123` | `/staff/foodcourt` |
| **Cinema Staff** | `cinema.staff@gmail.com` | `Cinema@123` | `/staff/cinema` |
| **Event Staff** | `event.staff@gmail.com` | `Event@123` | `/staff/event` |
| **Inventory / Warehouse Staff** | `inventory.staff@gmail.com` | `Inventory@123` | `/staff/inventory` |
| **Housekeeping Staff** | `housekeeping.staff@gmail.com` | `House@123` | `/staff/housekeeping` |
| **Maintenance Staff** | `maintenance.staff@gmail.com` | `Maintenance@123` | `/staff/maintenance` |
| **Security Staff** | `security.staff@gmail.com` | `Security@123` | `/staff/security` |
| **Customer Support Staff** | `support.staff@gmail.com` | `Support@123` | `/staff/support` |
| **Manager** | `manager@gmail.com` | `Manager@123` | `/manager` |
| **CEO** | `ceo@gmail.com` | `CEO@123` | `/ceo` |

*Note: Any invalid credentials show the generic message: `"Invalid email or password."`*

---

## 🚀 Running the Project

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev
```

The application is actively serving at:
**`http://localhost:5173/`**
