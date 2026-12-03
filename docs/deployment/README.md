# Deployment

## Scope

Server deployment packages **website** (`@app/website`) and **API** (`@app/api`) with Docker. The Electron desktop app is not containerized; it loads the deployed website origin via `WEBSITE_ORIGIN`.

MySQL is **external**. Compose does not start a database container.

## Prerequisites

1. MySQL 8.x reachable from the host/containers.
2. Database and user already created (example matching local credentials):

```sql
CREATE DATABASE personal_timeline CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'personal_timeline'@'%' IDENTIFIED BY '123456';
GRANT ALL PRIVILEGES ON personal_timeline.* TO 'personal_timeline'@'%';
FLUSH PRIVILEGES;
```

When binary logging is enabled, creating the migration triggers also requires an administrator to run:

```sql
SET PERSIST log_bin_trust_function_creators = 1;
```

`SET PERSIST` keeps the setting across MySQL restarts. The application user does not receive `SUPER`.

3. Copy `.env.example` to `.env` and set `DATABASE_URL` to the external instance (from Docker Desktop / Linux use `host.docker.internal` when MySQL runs on the host):

```bash
DATABASE_URL=mysql://personal_timeline:123456@host.docker.internal:3306/personal_timeline
SESSION_COOKIE_SECURE=false
API_ORIGIN=http://api:4000
```

Do not commit `.env`. Prefer stronger passwords outside local labs.

## Build and run

```bash
docker compose up --build -d
```

- Website: `http://127.0.0.1:3001` (host 3001, container 3000)
- API: `http://127.0.0.1:4000`

On API start, migrations under `apps/api/migrations` are applied automatically.

Desktop against this stack:

```bash
WEBSITE_ORIGIN=http://127.0.0.1:3001 pnpm --filter @app/desktop dev
```

## Notes

- Production host / TLS / mail provider remain open product decisions; this packaging does not select a cloud provider.
- The API connects to MySQL without TLS and allows the server to send its RSA public key, so `caching_sha2_password` and `sha256_password` can authenticate. Use a database path you trust.
- Set `SESSION_COOKIE_SECURE=true` only behind HTTPS.
