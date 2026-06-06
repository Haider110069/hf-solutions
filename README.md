# HF Solutions Node.js + MongoDB Backend

This project now includes a complete Express + MongoDB backend integrated with the existing `HF Solutions.html` frontend.

## Features

- Express REST API
- MongoDB models for:
  - Stats
  - Process steps
  - Services
  - Projects
  - Team members
  - Testimonials
  - Site settings
  - Contact messages
  - Admin users
- User accounts (register/login + profile)
- JWT admin authentication
- JWT user authentication
- Generic admin CRUD APIs for all content collections
- Seed script with data extracted from the existing HTML content
- Frontend integration:
  - Loads dynamic content from API
  - Submits contact form to backend API

## Project Structure

```text
HF SOLUTION/
  HF Solutions.html
  server.js
  package.json
  .env.example
  src/
    config/db.js
    middleware/auth.js
    models/
    routes/
    scripts/seed.js
    utils/
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env` from `.env.example` and update values:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/hf-solutions
USE_IN_MEMORY_DB=true
JWT_SECRET=change-this-to-a-long-random-secret
JWT_EXPIRES_IN=7d
ADMIN_EMAIL=admin@hfsolutions.com
ADMIN_PASSWORD=admin123
DEMO_USER_EMAIL=user@hfsolutions.com
DEMO_USER_PASSWORD=user1234
```

3. Seed database:

```bash
npm run seed
```

4. Run server:

```bash
npm run dev
```

Server runs on `http://localhost:5000`.

## Pages

- Website: `GET /`
- Admin login: `GET /admin`
- Admin panel: `GET /admin/panel`
- User login/register: `GET /login`
- User profile: `GET /profile`

## Public API

- `GET /api/health`
- `GET /api/public/site-data`
- `POST /api/public/contact`

Example contact payload:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Project Inquiry",
  "message": "I need a new business website."
}
```

## Admin API

### Auth

- `POST /api/admin/auth/login`

Payload:

```json
{
  "email": "admin@hfsolutions.com",
  "password": "admin123"
}
```

Response includes JWT token.

### Protected Routes (Bearer token required)

- `GET /api/admin/me`
- `GET /api/admin/:collection`
- `GET /api/admin/:collection/:id`
- `POST /api/admin/:collection`
- `PUT /api/admin/:collection/:id`
- `DELETE /api/admin/:collection/:id`
- `PUT /api/admin/site-settings` (singleton update)

Supported `:collection` values:

- `stats`
- `process`
- `services`
- `projects`
- `team`
- `testimonials`
- `site-settings`
- `contact-messages`

## Notes

- `HF Solutions.html` now fetches site content from `/api/public/site-data`.
- Contact form now sends messages to `/api/public/contact`.
- The frontend still works with fallback static content if API loading fails.

## User API

### Auth

- `POST /api/user/auth/register`
- `POST /api/user/auth/login`

### Protected (Bearer token required)

- `GET /api/user/me`
- `PUT /api/user/me`
