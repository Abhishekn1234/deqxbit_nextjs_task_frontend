# LocalMeet Frontend

Frontend for **LocalMeet – Meetup RSVP Tracker**, built with Next.js, React, TypeScript and Tailwind CSS.

## Tech Stack

- Next.js 16.3.0
- React 19
- TypeScript
- Tailwind CSS 4
- Zustand – authentication state/persistence
- TanStack React Query
- Lucide React

## Prerequisites

For local development without Docker:

- Node.js 22+
- npm 10+
- LocalMeet backend running on `http://localhost:5000`

For Docker:

- Docker Desktop with Docker Compose

## Project Structure

```text
frontend/
├── app/                  # Next.js App Router pages
├── components/           # Reusable UI components
├── core/                 # Zustand/auth state
├── entities/             # TypeScript domain types
├── hooks/                # Reusable application hooks
├── services/             # API service functions
├── api/                  # API client/interceptor
├── public/               # Static assets
├── Dockerfile
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Environment Variables

Create `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

`NEXT_PUBLIC_API_URL` is the base URL used by the frontend API client.

> Do not put passwords, JWT secrets or database credentials in frontend environment variables. Any `NEXT_PUBLIC_*` value can be exposed to the browser.

## Install Dependencies

From the `frontend` directory:

```bash
npm ci
```

If `package-lock.json` is not available, use:

```bash
npm install
```

## Run in Development

Start the backend first, then run:

```bash
npm run dev
```

The frontend will normally be available at:

```text
http://localhost:3000
```

## Production Build

Build the Next.js application:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

## Lint

```bash
npm run lint
```

## Main Application Flow

1. Register a user.
2. Login and store authentication state.
3. Browse events.
4. Create an event as the authenticated user.
5. Open an event details page.
6. Edit or delete an event only when the logged-in user owns it.
7. RSVP to an event using `GOING`, `MAYBE` or `DECLINED`.
8. View RSVP/attendee information where exposed by the application.

## Backend Connection

The frontend expects the backend API at:

```text
http://localhost:5000/api
```

For Docker Compose, the browser still uses `localhost:5000` because the request originates from the host browser, while the backend connects internally to MySQL using the Docker service name `mysql`.

## Docker

The root project contains the recommended Docker Compose configuration.

From the repository root:

```bash
docker compose down
docker compose up -d --build
docker compose ps
```

Open:

```text
http://localhost:3000
```

View frontend logs:

```bash
docker compose logs -f frontend
```

Stop the stack:

```bash
docker compose down
```

To remove the database volume as well (this deletes local MySQL data):

```bash
docker compose down -v
```

## Frontend Dockerfile

The Dockerfile installs dependencies, copies the source, creates a production Next.js build and starts it with `next start`.

The Compose service maps:

```text
Host 3000 -> Container 3000
```

## Troubleshooting

### API requests fail

Check that the backend is running:

```bash
docker compose ps
```

Then verify the frontend environment variable:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### Port 3000 is already in use

Stop the process using port 3000 or change the host-side port mapping in the root `docker-compose.yml`.

### Frontend container is not starting

Check:

```bash
docker compose logs frontend
```

Rebuild without cache if required:

```bash
docker compose build --no-cache frontend
docker compose up -d
```

## Important Submission Notes

Do not commit these generated/local folders:

```text
node_modules/
.next/
```

Do not commit real production secrets.
