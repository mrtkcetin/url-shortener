# URL Shortener

A lightweight, full-stack URL shortener application built with **Node.js (Express)**, **MySQL**, and **React (Vite)** (styled with Pico.css). Built to demonstrate clean RESTful API design, JWT authentication, and click analytics with a minimal, responsive interface.

## Key Features

- **JWT Authentication & Security:** Passwords hashed with `bcrypt`, stateless `Bearer` token authentication via Express middleware, and strict user-scoped ownership checks on all link operations.
- **RESTful JSON API:** Consistent `{ "response": ... }` response format with proper HTTP status codes (`200`, `201`, `400`, `401`, `404`, `409`, `500`) and sanitized error handling (no raw database errors exposed to clients).
- **Strict Input & URL Validation:** Validates credentials, checks `http`/`https` protocol and hostname via `new URL()`, and enforces positive integer ID checks.
- **Short Code Generation & Click Analytics:** Generates 6-character `base64url` short codes using Node's `crypto` module. Redirects log click metadata (`ip_address`, `user_agent`, `clicked_at`) and aggregate click counts via `LEFT JOIN` + `GROUP BY`.
- **SQL Injection Prevention & Referential Integrity:** Parameterized queries with `mysql2` connection pooling and cascading foreign keys (`ON DELETE CASCADE`) across `users`, `links`, and `clicks`.
- **Clean React Frontend:** Centralized `fetch` API client with automatic Bearer token injection and `401` session expiration handling, one-click clipboard copy with tooltip feedback, and a lightweight [Pico.css](https://picocss.com/) UI.

## Tech Stack

- **Backend:** Node.js, Express 5, MySQL (`mysql2`), `jsonwebtoken`, `bcrypt`, `cors`, `dotenv`
- **Frontend:** React (Vite), [Pico.css](https://picocss.com/)

## API Endpoints

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register a new user account |
| `POST` | `/api/auth/login` | Public | Authenticate user and receive a JWT |
| `GET` | `/api/links` | Bearer | List the authenticated user's links with click counts |
| `POST` | `/api/links` | Bearer | Create a shortened URL (`original_url`) |
| `DELETE` | `/api/links/:id` | Bearer | Delete a link owned by the authenticated user |
| `GET` | `/:code` | Public | Redirect to the original URL and record a click |

## Setup & Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/mrtkcetin/url-shortener.git
   cd url-shortener
   ```

2. Create a MySQL database and import `server/database.sql`.

3. Configure and start the backend:
   ```bash
   cd server
   npm install
   ```
   Create a `.env` file in `server/`:
   ```env
   PORT=3000
   DB_HOST=localhost
   DB_USER=root
   DB_PASS=your_password
   DB_NAME=your_database
   JWT_SECRET=your_jwt_secret
   ```
   Start the server:
   ```bash
   npm run dev
   ```

4. Configure and start the frontend:
   ```bash
   cd ../client
   npm install
   ```
   Create a `.env` file in `client/`:
   ```env
   VITE_API_URL=http://localhost:3000
   ```
   Start the dev server:
   ```bash
   npm run dev
   ```

## Screenshots

<img width="1065" height="552" alt="Screenshot 2026-12-13 195956" src="https://github.com/user-attachments/assets/02fc53e3-4612-4517-8c41-fb41f10f5f4b" />
<img width="1066" height="658" alt="Screenshot 2026-12-13 195500" src="https://github.com/user-attachments/assets/c2df4838-c78b-41cb-846f-2106285a83b3" />
