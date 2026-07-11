# Deployment Guide

**Recommended free combo (as of July 2026):**

| Layer | Service | Why |
|---|---|---|
| MySQL database | **Aiven for MySQL — Free Tier** | Genuinely free forever, no credit card, no time limit (1 GB RAM/storage, single node). Render and Railway no longer offer a comparable no-cost MySQL option — Render's free databases are Postgres-only, and Railway's free trial expires after 30 days / $5 credit. |
| Spring Boot backend | **Render — Free Web Service** | Deploys straight from GitHub, no credit card, free HTTPS. Note: it spins down after ~15 minutes of inactivity, so the first request after idling takes 30–60s to "wake up" — fine for a project/demo, mention it if a professor tests it cold. |
| Angular frontend | **Netlify** | Best-in-class free static hosting for Angular's production build, instant global CDN, auto HTTPS, deploys from GitHub on every push. |

If you'd rather pay a small amount for something that never sleeps, Railway (~$5/month after its 30-day trial) can host the backend + MySQL together in one project — see the note at the end.

---

## Part 1 — Push your code to GitHub

```bash
cd crm-backend
git init
git add .
git commit -m "Initial commit: Spring Boot CRM backend"
git branch -M main
git remote add origin https://github.com/<your-username>/crm-backend.git
git push -u origin main
```

Repeat the same for `crm-frontend` as a separate repository (two repos = two independent deploys, which is simplest for Render + Netlify).

---

## Part 2 — Create the free MySQL database on Aiven

1. Go to **aiven.io** and sign up (GitHub or Google login, no credit card needed).
2. Create a new project, then click **"Create service"** → choose **MySQL** → select the **Free** plan → pick any region close to you → create the service.
3. Wait ~2 minutes for it to become "Running". Open the service's **Overview** tab and copy:
   - Host
   - Port
   - User (usually `avnadmin`)
   - Password
   - Default database name (usually `defaultdb`)
4. Connect to it once locally to load your schema (replace the placeholders):
   ```bash
   mysql --host=<HOST> --port=<PORT> --user=avnadmin --password=<PASSWORD> --ssl-mode=REQUIRED defaultdb < sql/schema.sql
   ```
   > Aiven requires SSL connections. The `--ssl-mode=REQUIRED` flag handles that for the CLI import.

---

## Part 3 — Deploy the Spring Boot backend on Render

1. Go to **render.com** and sign up / log in with GitHub.
2. Click **New +** → **Web Service** → connect your `crm-backend` repository.
3. Configure:
   - **Runtime:** Docker *or* Native (Render auto-detects Maven/Java — if it doesn't, add a simple `Dockerfile`, see below).
   - **Build Command:** `./mvnw clean package -DskipTests`
   - **Start Command:** `java -jar target/crm-backend-1.0.0.jar`
   - **Plan:** Free
4. Add these **Environment Variables** (Render dashboard → Environment):
   | Key | Value |
   |---|---|
   | `DB_URL` | `jdbc:mysql://<AIVEN_HOST>:<AIVEN_PORT>/defaultdb?useSSL=true&requireSSL=true&serverTimezone=UTC` |
   | `DB_USERNAME` | `avnadmin` |
   | `DB_PASSWORD` | `<your Aiven password>` |
   | `CORS_ORIGINS` | `https://<your-netlify-site>.netlify.app` (update after Part 4) |
   | `PORT` | `8080` (Render sets this automatically, but it's already wired via `application.properties`) |
5. Click **Create Web Service**. Render builds and deploys; you'll get a URL like `https://crm-backend-xxxx.onrender.com`.
6. Test it: `https://crm-backend-xxxx.onrender.com/api/lead-types` should return JSON.

**Optional Dockerfile** (drop this in `crm-backend/` if Render's auto-detect doesn't pick up Maven):
```dockerfile
FROM eclipse-temurin:17-jdk-alpine AS build
WORKDIR /app
COPY . .
RUN ./mvnw clean package -DskipTests

FROM eclipse-temurin:17-jre-alpine
WORKDIR /app
COPY --from=build /app/target/crm-backend-1.0.0.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

---

## Part 4 — Deploy the Angular frontend on Netlify

1. Before pushing, update `crm-frontend/src/environments/environment.prod.ts` with your real Render URL:
   ```ts
   export const environment = {
     production: true,
     apiUrl: 'https://crm-backend-xxxx.onrender.com/api'
   };
   ```
   Commit and push this change.
2. Go to **netlify.com** → sign up/log in with GitHub.
3. Click **Add new site → Import an existing project** → pick your `crm-frontend` repo.
4. Configure the build:
   - **Build command:** `npm run build:prod`
   - **Publish directory:** `dist/crm-frontend`
5. Click **Deploy site**. Netlify gives you a URL like `https://your-site-name.netlify.app`.
6. Add a `_redirects` file so Angular's client-side routing works on refresh/deep links:
   ```
   /*    /index.html   200
   ```
   Place it at `crm-frontend/src/_redirects` (Angular's `assets` array already copies `src/assets`, so either put it there or add `"src/_redirects"` to the `assets` array in `angular.json`), then redeploy.

7. Go back to Render and update the `CORS_ORIGINS` environment variable to your real Netlify URL, then trigger a redeploy on Render so the backend accepts requests from your live frontend.

---

## Part 5 — Verify everything end-to-end

1. Open your Netlify URL.
2. Log in with `admin` / `admin123` (from the seed data).
3. Confirm the Dashboard loads stats — if it hangs on first load, that's Render's free-tier cold start (wait ~30–60s and refresh).
4. Create a test lead, add a follow-up and a note, check the Reminders page.

---

## Alternative: everything on Railway (small monthly cost, never sleeps)

If cold starts are a dealbreaker (e.g., a live demo for evaluation), Railway can host **both** the Spring Boot backend and MySQL in one project:
1. Sign up at railway.com, start a new project, add a **MySQL** service from the template marketplace, and note its connection variables.
2. Add a second service from your `crm-backend` GitHub repo; Railway auto-detects the Maven build.
3. Set the same `DB_URL` / `DB_USERNAME` / `DB_PASSWORD` / `CORS_ORIGINS` variables as above, pointing at Railway's MySQL service.
4. Keep the Angular frontend on Netlify as described in Part 4, pointing `apiUrl` at your Railway backend URL.

Railway's free trial gives $5 of credit for 30 days; after that it's roughly $5/month for light usage — worth it only if you need an always-on demo.
