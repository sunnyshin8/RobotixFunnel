
# RobotixFunnel System Architecture

## Architecture Diagram

```mermaid
graph TD
    subgraph ClientLayer ["Client Layer"]
        Storefront["Storefront (Next.js)"]
        Admin["Admin Panel (Next.js)"]
        Dashboard["Warehouse Dashboard (React)"]
    end

    subgraph CDNLayer ["CDN Layer"]
        CDN["CDN (cdn.mypni.com)"]
    end

    subgraph CoreServices ["Core Services (Local/Server)"]
        PlatformBackend["Platform Backend :9000 (Node.js)"]
        BackendV2["Backend v2 :9000 (Fastify — WIP)"]
        Orchestrator["Warehouse Orchestrator (Express.js)"]
    end

    subgraph DataLayer ["Data Layer"]
        DB[("PostgreSQL")]
        Cache[("Redis")]
    end

    subgraph CloudInfrastructure ["Cloud Infrastructure (Vultr Cloud GPU — Planned)"]
        IsaacSim["NVIDIA Isaac Sim (scripts ready, not connected)"]
    end

    Storefront -- "REST API (8000 to 9000)" --> PlatformBackend
    Admin -- "REST API (3001 to 9000)" --> PlatformBackend
    
    PlatformBackend -- "SQL" --> DB
    PlatformBackend -- "Cache" --> Cache
    
    Orchestrator -- "WebSockets (4000)" --> Dashboard
    Orchestrator -- "REST/Webhooks (Warehouse Callback)" --> PlatformBackend
    
    IsaacSim -- "Python API" --> Orchestrator

    Storefront -- "Static Assets / Images" --> CDN
    Admin -- "Static Assets / Images" --> CDN
```

## Component Overview

### 1. Storefront (`nextjs-storefront`)
- **Port**: 8000
- **Tech**: Next.js 15, React, Tailwind CSS
- **Purpose**: The public-facing e-commerce website where customers browse products, place orders, and manage their accounts.
- **Key Interactions**: Fetches products from Platform Backend, submits orders.

### 2. Admin Panel (`admin-panel`)
- **Port**: 3001
- **Tech**: Next.js 16
- **Purpose**: The management interface for store owners and staff.
- **Features**: Dashboard for stats, CMS for content, order management, and inventory control.

### 3. Platform Backend — **Active Primary Backend**
- **Port**: 9000
- **Tech**: Headless Commerce Engine (Node.js)
- **Purpose**: The current primary backend. Handles all business logic: products, orders, customers, payments, and shipping.
- **Dependencies**: Requires PostgreSQL for persistent data and Redis for event queues/caching.
- **Note**: The Storefront, Admin Panel, and Warehouse Orchestrator all actively call this service.

### 3b. Backend v2 (`/backend-v2`) — **Work In Progress**
- **Port**: 9000 (planned replacement)
- **Tech**: Fastify 5, Drizzle ORM, Clean Architecture
- **Purpose**: Custom-built backend to eventually replace the Platform Backend with full ownership over business logic.
- **Status**: ⚠️ Under active development — not yet connected to storefront or admin.

### 4. Warehouse Orchestrator (`warehouse-orchestrator`)
- **Port**: 4000
- **Tech**: Express.js, Socket.IO
- **Purpose**: The "brain" of the warehouse. It:
  - Receives new orders from the Platform Backend.
  - Calculates paths for robots (A* algorithm).
  - Assigns tasks to robots (Picking, Packing, Sorting).
  - Communicates status updates back to the Platform Backend.

### 5. CDN Layer (`cdn.mypni.com`)
- **Tech**: Cloudflare CDN / Custom Edge Proxy
- **Purpose**: Serves static assets (product images, brand logos, media) from edge nodes closest to the user.
- **Integration**: Whitelisted in the storefront's `next.config.js` `remotePatterns`. Next.js Image Optimization serves `avif`/`webp` formats with a 24h cache TTL.
- **Planned Expansion**: Full JS/CSS bundle offloading through edge proxy in front of both the storefront and admin panel.

### 6. Warehouse Digital Twin — NVIDIA Isaac Sim (**Planned / Not Active**)
- **Host**: **Vultr Cloud GPU** (or similar GPU instance)
- **Tech**: NVIDIA Omniverse / Isaac Sim, Python
- **Status**: ⚠️ Setup scripts (`launch.sh`, `stream.sh`) are ready inside `warehouse-orchestrator/isaac-sim/`, but the orchestrator is **not currently connected** to Isaac Sim. The warehouse simulation runs as an internal JavaScript engine.
- **Planned Role**:
  - Photorealistic 3D physics simulation of the physical warehouse.
  - Simulates AGV robot movement, shelf lifting, and navigation physics.
  - Can generate synthetic training data for real-world robot deployment.

## The Role of Vultr Cloud GPU

**Why is it needed?**
The project includes a **Digital Twin** component built with **NVIDIA Isaac Sim**. Isaac Sim is a high-fidelity simulation platform that uses heavy ray-tracing and physics calculations. It cannot run effectively on standard CPUs or weak integrated graphics. It requires a powerful discrete GPU (usually NVIDIA RTX series).

**Usage in this Project:**
1.  **Hosting the Simulation**: The Vultr Cloud GPU instance acts as the dedicated server to run the Docker container for Isaac Sim (`nvcr.io/nvidia/isaac-sim`).
2.  **Rendering & Compute**: It handles the heavy lifting of rendering the 3D warehouse scene (visuals) and calculating the physics collisions (robot movement).
3.  **Headless Execution**: Typically, it runs in "headless" mode on the cloud, accepting commands from the `warehouse-orchestrator` and sending back telemetry or video streams.
4.  **Accessibility**: It allows you to run the heavy simulation in the cloud while your local development machine (laptop) runs the lighter web components (Next.js, Node.js).

## Key Terminology

### Query Curious
- **What is it?**: The organization or developer credited with creating this project.
- **Role**: Author/Creator. You will see "Created by Query Curious" in the documentation.

### RobotixFunnel
- **What is it?**: The name of this specific e-commerce platform project.
- **Context**: It is the brand name for this demo/template e-commerce store (likely "Carpathian Commerce").

### Platform Backend
- **What is it?**: The headless commerce engine powering all store operations (API-first, library-driven).
- **Role**: It is the **core operating system** of the store. It provides all the logic for:
  - **Carts & Checkout**: Handling items, totals, and purchases.
  - **Orders**: Storing and managing customer orders.
  - **Products**: Managing the catalog, variants, and inventory.
  - **Customers**: User accounts and authentication.
- **Future**: Backend v2 (Fastify, Clean Architecture) is being actively developed to replace it with a fully custom, self-owned solution.
