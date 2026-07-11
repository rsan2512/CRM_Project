# Customer Lead CRM — Full Stack Project

A complete Customer Lead CRM built with **Angular 17 + Angular Material**, **Spring Boot 3**, and **MySQL**, for managing leads across unlimited business categories (School Admission, Apartments, Property, Laptops, Insurance, Cars, Hospitals, etc.).

---

## 1. What's included

| Part | Tech | Location |
|---|---|---|
| Backend REST API | Spring Boot 3, Spring Data JPA, Bean Validation | `crm-backend/` |
| Frontend UI | Angular 17, Angular Material, Reactive Forms | `crm-frontend/` |
| Database | MySQL 8 | `sql/schema.sql` |
| API testing | Postman | `crm-backend/postman_collection.json` |

### Modules implemented
1. **Login** — simple username/password against the `users` table (no Spring Security, as required).
2. **Lead Type Management** — Add / Update / Delete / View, unlimited categories.
3. **Customer Lead Management** — all fields from the assignment spec, full CRUD.
4. **Follow-up Management** — history per lead; adding a follow-up updates the lead's status and next follow-up date automatically.
5. **Dashboard** — Total Leads, Today's Follow-ups, Pending Follow-ups, Hot Customers, Closed Won/Lost, New This Month, Overdue.
6. **Search & Filter** — by Lead Type, Status, Priority, City, Mobile, plus a global search box; server-side pagination & sorting.
7. **Reminders page** — today's and overdue follow-ups in one place, with WhatsApp quick-contact.
8. **Notes** — unlimited notes per lead (inside the lead detail page).

### Bonus features included
- Excel export (`xlsx`) and PDF export (`jspdf`) of the lead list
- Pagination + column sorting (server-side)
- Global search box
- Dark mode toggle (persisted in browser)
- WhatsApp quick-contact button on every lead row/detail page

---

## 2. Prerequisites

Install these before you start:
- **Java 17+** and **Maven 3.9+**
- **Node.js 18+** and **npm 9+**
- **MySQL 8+** (or a free cloud MySQL — see `DEPLOYMENT.md`)
- **Angular CLI**: `npm install -g @angular/cli@17`

---

## 3. Step-by-step: run it locally

### Step A — Create the database
```bash
mysql -u root -p < sql/schema.sql
```
This creates the `customer_lead_crm` database, all 5 tables (`users`, `lead_type`, `customer_lead`, `follow_up`, `notes`), and seeds sample data — including a login user:
- **username:** `admin`
- **password:** `admin123`

### Step B — Run the Spring Boot backend
```bash
cd crm-backend
```
Open `src/main/resources/application.properties` and check the DB credentials match your local MySQL (defaults to `root` / `root`). Then:
```bash
mvn spring-boot:run
```
The API starts at **http://localhost:8080/api**. Test it:
```bash
curl http://localhost:8080/api/lead-types
```

### Step C — Run the Angular frontend
```bash
cd crm-frontend
npm install
ng serve
```
Open **http://localhost:4200** in your browser. Log in with `admin` / `admin123`.

> The frontend is pre-configured to call `http://localhost:8080/api` in `src/environments/environment.ts`. No changes needed for local dev.

### Step D — Import the Postman collection (optional, for API testing)
Open Postman → Import → select `crm-backend/postman_collection.json`. It already points to `http://localhost:8080/api`.

---

## 4. Project structure

```
crm-backend/
  src/main/java/com/crm/
    entity/        JPA entities (User, LeadType, CustomerLead, FollowUp, Note)
    dto/           Request/response DTOs with validation annotations
    repository/    Spring Data JPA repositories (+ Specifications for search)
    service/       Business logic layer
    controller/    REST controllers (/api/...)
    exception/     Global exception handler + custom exceptions
    config/        CORS configuration
  src/main/resources/application.properties

crm-frontend/
  src/app/
    core/
      models/      TypeScript interfaces matching backend DTOs
      services/    HttpClient services for each module
      guards/      Route guard (redirects to /login if not authenticated)
    shared/        Material module, confirm-delete dialog
    features/
      login/
      dashboard/
      lead-type/
      customer-lead/   list + add/edit form + detail (tabs: overview, follow-ups, notes)
      reminders/

sql/schema.sql       Full DDL + seed data
```

---

## 5. How the pieces fit together (for your understanding / viva)

- **Login** is intentionally simple: the frontend posts `{username, password}` to `/api/auth/login`, the backend checks it against the `users` table with a plain repository query, and the frontend stores the response in `localStorage`. There is no Spring Security filter chain, matching the assignment's requirement.
- **Search & Filter** on the backend uses **JPA Specifications** (`CustomerLeadRepository extends JpaSpecificationExecutor`) so any combination of filters (lead type, status, priority, city, mobile, date range, global text) can be applied dynamically without writing dozens of query methods.
- **Follow-up Management**: every time you log a follow-up against a lead, the service also updates the parent lead's `status` and `nextFollowupDate` — so the Reminders page and Dashboard always reflect the latest state.
- **Dashboard stats** are computed with lightweight COUNT queries rather than loading all leads into memory, so it stays fast as data grows.
- **Angular Material** is used throughout (tables, forms, dialogs, tabs, datepickers, snackbars) for a consistent, professional UI. Dark mode swaps a set of CSS variables at the `<body>` level.

---

## 6. Screenshots checklist (for your submission)

Take screenshots of:
1. Login page
2. Dashboard with stats
3. Customer Leads list with filters applied
4. Add/Edit Lead form
5. Lead detail page → Follow-up History tab
6. Lead detail page → Notes tab
7. Lead Type management page
8. Reminders page
9. Dark mode enabled
10. Excel/PDF export result

---

## 7. Deployment

See **`DEPLOYMENT.md`** for a full step-by-step guide to deploy:
- Frontend → **Netlify**
- Backend → **Render**
- MySQL → **Railway** or **Aiven** (both have free tiers)

---

## 8. Evaluation mapping (from the assignment rubric)

| Criterion | Where it's addressed |
|---|---|
| Database (10) | `sql/schema.sql` — normalized 5-table schema, FKs, indexes |
| Spring Boot APIs (20) | Layered controller → service → repository, DTOs, validation, exception handling |
| Angular UI (20) | Angular Material components throughout, responsive layout |
| CRUD (15) | Full CRUD for Lead Types and Customer Leads, create/delete for Follow-ups & Notes |
| Search/Filter (10) | Dynamic Specification-based search with 7+ filter combinations + global search |
| Validation (10) | Bean Validation backend + Angular Reactive Forms validators (required, pattern, email) |
| Dashboard (5) | 8 live stat cards + today's/overdue follow-up lists |
| Code Quality (5) | Layered architecture, DTOs, consistent naming, reusable services/components |
| UI Design (5) | Angular Material, dark mode, status/priority color coding, responsive grid |
