# RobotixFunnel - AI-Powered E-Commerce & Warehouse Automation Platform

> **Created by [Query Curious](https://qubitpage.com)**

A comprehensive full-stack e-commerce solution integrating a modern storefront, a powerful admin dashboard, a robust backend service, and an innovative AI-driven warehouse digital twin. The system leverages **Gemini AI** for warehouse optimization and **Next.js** for high-performance frontend interfaces.

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![Fastify](https://img.shields.io/badge/Fastify-5.0-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-blue)
![Drizzle ORM](https://img.shields.io/badge/Drizzle_ORM-0.39-yellow)
![Gemini AI](https://img.shields.io/badge/Google_Gemini-2.0-blue)

---

## 🏗️ Project Structure

The workspace contains four main modules:

### 1. **Storefront** (`/frontend`)
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **Features**:
  - Validated Product Catalog
  - Dynamic Cart & Checkout
  - Customer Accounts
  - Integration with Backend API

### 2. **Admin Panel** (`/Admin01`)
- **Framework**: Next.js 16
- **Features**:
  - Comprehensive Dashboard
  - Product & Inventory Management
  - Order Processing
  - Supplier Management
  - Settings Configuration

### 3. **Backend Service** (`/backend-v2`)
- **Framework**: Fastify (Node.js)
- **Architecture**: Clean Architecture with CDM Layer
- **Database**: PostgreSQL with Drizzle ORM
- **Key Responsibilities**:
  - Core Business Logic
  - API Endpoints for Storefront & Admin
  - Data Persistence & Validation
  - Authentication (JWT)

### 4. **Warehouse Orchestrator** (`/warehouse-orchestrator`)
- **Type**: Digital Twin / Simulation Server
- **Tech Stack**: Node.js, Express, Socket.io, Three.js (Frontend Visualization)
- **AI Integration**: **Google Gemini 2.0 Flash**
- **Functionality**:
  - Real-time simulation of warehouse operations (AGV Robots)
  - AI-based pathfinding and task optimization
  - Visual representation of stock movements
  - Socket-based communication for real-time updates

---

## 🚀 Getting Started

### Prerequisites
- Node.js 20+
- PostgreSQL
- npm or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd AItron
   ```

2. **Install Dependencies**
   Navigate to each folder and install dependencies:
   ```bash
   # Warehouse Orchestrator
   cd warehouse-orchestrator
   npm install

   # Backend
   cd ../backend-v2
   npm install

   # Admin
   cd ../Admin01
   npm install

   # Frontend
   cd ../frontend
   npm install
   ```

3. **Environment Setup**
   Create `.env` files in each directory based on the provided examples or requirements.
   - **Warehouse Orchestrator**: Requires `GEMINI_API_KEY` and Database Config.
   - **Backend**: Requires `DATABASE_URL` (PostgreSQL connection string).

### Running the Platform

Runs services individually in separate terminals:

**Warehouse Orchestrator (Port 4000)**
```bash
cd warehouse-orchestrator
npm run dev
```

**Admin Panel (Port 3001)**
```bash
cd Admin01
npm run dev
```

**Storefront (Port 8000)**
```bash
cd frontend
npm run dev
```

**Backend API (Port 9000)**
```bash
cd backend-v2
npm run dev
```

---

## 🌐 CDN Layer

A CDN (Content Delivery Network) layer is integrated into the platform to accelerate static asset delivery:

- **Domain**: `cdn.mypni.com` — whitelisted in the storefront's `next.config.js` for optimized image delivery.
- **Purpose**: Serves product images, brand logos, and other static media from edge locations closer to end users.
- **Next.js Image Optimization**: Works in tandem with Next.js `<Image>` component to serve `avif`/`webp` formats, apply device-aware resizing, and cache responses for 24 hours (`minimumCacheTTL: 86400`).
- **Planned Expansion**: Full static asset offloading (JS bundles, CSS, fonts) through a Cloudflare or similar edge proxy in front of the storefront and admin panel.

---

## 🧠 AI Features

The **Warehouse Orchestrator** utilizes **Gemini 2.0 Flash** to:
- Optimize robot paths within the warehouse grid.
- Predict and resolve potential bottlenecks.
- Coordinate complex multi-robot tasks efficiently.
