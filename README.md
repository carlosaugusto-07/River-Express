# 🌊 River Express

A web platform for managing **river deliveries**: customers place orders, administrators approve or reject them and track everything (equipment, products, packaging and routes) in a dashboard with a map.

Final project developed by a team (edit here: team member names and institution).

---

## ✨ Features

- 🔐 **JWT authentication** (login, `ADMIN` and `USER` roles)
- 🔑 **Password recovery and reset**
- 📦 **Orders**: created by users, approved or rejected by administrators
- 🗺️ **Order tracking** with a map (Leaflet)
- 🚤 **Equipment** (drones and boats): create, edit, view and delete
- 🧴 **Products and packaging**: full CRUD
- 📚 **Data library** (equipment, products and packaging)
- 👥 **User catalog** and account page
- 📊 Main dashboard with charts

## 🧱 Tech Stack

| Layer | Stack |
| --- | --- |
| **Front-end** | React 19, TypeScript, Vite 7, Tailwind CSS 4, shadcn/ui (Radix UI), TanStack Query, React Hook Form + Zod, React Router, Leaflet, Recharts, Axios |
| **Back-end** | Java 21, Spring Boot 3.5, Spring Security + JWT (jjwt), Spring Data JPA, Bean Validation, Lombok |
| **Database** | MySQL |

## 📁 Repository Structure

```
river-express/
├── frontend/              # React app (Vite)
├── backend/               # Current REST API (Spring Boot 3.5), used by the front-end
└── legacy/
    └── back-end-v1/       # First version of the back-end (Spring Boot 3.3), kept for history
```

> The `legacy/back-end-v1` folder contains an earlier version of the API, with missions, telemetry, reports, Swagger and email sending. It is **not required** to run the current project.

## ✅ Prerequisites

- [Java 21](https://adoptium.net/)
- [Node.js 20+](https://nodejs.org/) and npm
- [MySQL 8+](https://dev.mysql.com/downloads/)

## 🚀 Getting Started

### 1. Database

```sql
CREATE DATABASE riverexpressdb;
```

### 2. Back-end

```bash
cd backend
cp src/main/resources/application.properties.example src/main/resources/application.properties
# edit the file: set your MySQL user/password and your own jwtSecret
./mvnw spring-boot:run        # on Windows: mvnw.cmd spring-boot:run
```

The API runs at **http://localhost:8080**. On first run, the tables are created automatically (`ddl-auto=update`) and an initial administrator user is created by `DataInitializer` (check the email and password in `backend/src/main/java/com/riverexpress/Config/DataInitializer.java` and **change the password** outside development environments).

### 3. Front-end

```bash
cd frontend
cp .env.example .env          # optional: adjust VITE_BACKEND_URL
npm install
npm run dev
```

The app opens at **http://localhost:5173**.

### Environment Variables

| Where | Variable | Default | Description |
| --- | --- | --- | --- |
| frontend | `VITE_BACKEND_URL` | `http://localhost:8080` | API base URL |
| backend | `riverexpress.app.jwtSecret` | — | Secret used to sign the JWT |
| backend | `riverexpress.app.jwtExpirationMs` | `86400000` | Token lifetime (24 h) |

## 🔌 Main Endpoints (current API)

| Method | Route | Description |
| --- | --- | --- |
| POST | `/api/auth/signin` | Log in (returns the JWT) |
| POST | `/api/users` | Register a user |
| GET/POST/PUT/DELETE | `/api/products` | Product CRUD |
| GET/POST/PUT/DELETE | `/api/equipment` | Equipment CRUD |
| GET | `/equipments`, `/products` | Data for the data library |
| POST | `/orders` | Create an order |
| GET | `/admin/orders/pending` | List pending orders (admin) |
| PUT | `/admin/orders/{id}/approve` | Approve an order (admin) |
| PUT | `/admin/orders/{id}/reject` | Reject an order (admin) |

## 🔒 Security

- Credentials (database, JWT, email) are **not** stored in the repository: use the `*.example` files and keep the real `application.properties` out of Git.
- The back-end CORS is only allowed for `http://localhost:5173`; adjust it in `WebSecurityConfig` before deploying.

## 📜 Front-end Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Production build |
| `npm run preview` | Previews the build |
| `npm run lint` | Runs ESLint |

## 👥 Authors

- Your name — [@your-username](https://github.com/your-username)

## 📄 License

Choose a license for the project (e.g., MIT) or remove this section.
