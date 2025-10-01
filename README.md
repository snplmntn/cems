# DevTeam Backend Challenge: Community Event Management System (CEMS)

Welcome, this repository is my submission for the Backend Developer Challenge (Freestyle Edition) as described in the [challenge document](https://docs.google.com/document/d/1MhN85fLG9RD62r6EdHX0dMwss5ZYQEHAL6xpegAIGsU/edit?usp=sharing).

## About This Project

This is a production-grade backend for a **Community Event Management System** (CEMS), built with **Supabase** and **Express.js (TypeScript)**. It is designed to manage events, user registrations, and notifications for campus organizations and real-world communities.

**This is not a tutorial or a toy project.** This is the kind of code and architecture you will be expected to deliver as a member of DevTeam: real features, real security, real deadlines, and real users.

---

## Challenge Requirements & How This Project Delivers

- **Authentication & Authorization:** JWT-based authentication, password hashing (bcrypt), and robust role-based access control (RBAC) for admin, organizer, and user roles.
- **CRUD Operations:** Full RESTful CRUD for Users, Events, Registrations, and Notifications.
- **Database Design:** Normalized Postgres schema (see `supabase/migrations/001_init.sql`) with proper relationships, foreign keys, and indexes for performance.
- **API Design:** RESTful endpoints, consistent response format, Zod-based input validation, and proper HTTP status codes.
- **Security:** Helmet, CORS, HPP, rate limiting, and input sanitization.
- **Advanced Features:**
  - Pagination and caching for popular events
  - Real-time updates via Socket.IO (announcements, registration counts, notifications)
  - Comprehensive error handling and consistent API responses
  - Unit tests with Jest and Supertest

---

## Setup & Running Locally

1. **Clone the repository**
   ```bash
   git clone <your-fork-url>
   cd CEMS
   ```
2. **Copy environment variables**
   ```bash
   cp .env.example .env
   # Fill in Supabase URL, service key, JWT secret, etc.
   ```
3. **Install dependencies**
   ```bash
   npm install
   ```
4. **Run in development**
   ```bash
   npm run dev
   ```
5. **Build and run in production**
   ```bash
   npm run build
   npm start
   ```
6. **Run tests**
   ```bash
   npm test
   ```

---

## API Overview

All endpoints are mounted under `/api/v1`.

### Auth

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/logout`

### Users

- `GET /api/v1/users` (admin, paginated)
- `GET /api/v1/users/:id`
- `PATCH /api/v1/users/:id`
- `DELETE /api/v1/users/:id` (admin)

### Events

- `GET /api/v1/events` (paginated)
- `GET /api/v1/events/:id`
- `POST /api/v1/events` (organizer/admin)
- `PATCH /api/v1/events/:id` (organizer/admin)
- `DELETE /api/v1/events/:id` (admin)

### Registrations

- `GET /api/v1/events/:eventId/registrations`
- `POST /api/v1/events/:eventId/registrations`
- `PATCH /api/v1/registrations/:id`

### Notifications

- `GET /api/v1/notifications` (current user)
- `PATCH /api/v1/notifications/:id/read`

---

## Example Users

Use these credentials to test authentication, RBAC, and protected routes:

**Admin**

```json
{
  "name": "Admin",
  "email": "admin@cems.sean",
  "password": "password123!"
}
```

**Organizer**

```json
{
  "name": "Organizer",
  "email": "organizer@cems.sean",
  "password": "password123!"
}
```

**User**

```json
{
  "name": "User",
  "email": "user@cems.sean",
  "password": "password123!"
}
```

---

## Architecture & Design

- **Folder Structure:**
  - `src/` – All source code
    - `api/v1/routes/` – Route definitions for each resource
    - `api/v1/controllers/` – Controllers for business logic
    - `services/` – Supabase data access and business logic
    - `middlewares/` – Auth, validation, error handling, sanitization
    - `utils/` – AppError, catchAsync helpers
    - `config/` – Supabase client config
- **Database:**
  - PostgreSQL via Supabase, schema and migrations in `supabase/migrations/`
- **Validation:**
  - Zod schemas for all input validation
- **Testing:**
  - Jest and Supertest for unit/integration tests
- **Real-time:**

  - Socket.IO for live event/notification updates

  ***

## API Documentation

For full API details and example requests, see the live Postman documentation:

[CEMS API Documentation (Postman)](https://documenter.getpostman.com/view/28325866/2sB3QFRYBS)