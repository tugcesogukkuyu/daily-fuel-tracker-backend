# Daily Fuel Tracker Backend

Node.js + Express.js REST API that powers the Daily Fuel Tracker mobile application.

The backend handles authentication, data persistence, and domain-specific operations including meals, exercises, water tracking, food catalog delivery, and blog content management. All user data is stored in PostgreSQL.

---

## Architecture

The backend follows a layered architecture:

| Layer | Responsibility |
|---|---|
| Routes | Define API endpoints |
| Controllers | Handle request and response lifecycle |
| Services | Contain business logic |
| Repositories | Handle database interactions |
| Utils | Provide shared helper functions |
| Data | Static or curated data sources |
| Scripts | Seed and data initialization processes |

---

## Request Flow

```text
Incoming HTTP Request
→ Route Layer
→ Controller Layer
→ Service Layer
→ Repository Layer
→ PostgreSQL
→ Response Serialization
→ Client Response
```

---

## Runtime Domains

| Domain |
|---|
| auth |
| foods |
| blogs |
| meals |
| exercises |
| exercise_catalog |
| water |

---

## Technologies

| Layer | Technology | Purpose |
|---|---|---|
| Runtime | Node.js | JavaScript runtime environment |
| Framework | Express.js | HTTP server and routing |
| Database | PostgreSQL | Relational data persistence |
| DB Client | pg | PostgreSQL query interface |
| Security | bcryptjs | Password hashing |
| Security | jsonwebtoken | JWT generation and verification |
| Config | dotenv | Environment variable management |
| Dev Tooling | nodemon | Auto-restart during development |

---

## Project Structure

```text
daily_fuel_tracker_backend/
├── src/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── auth_controller.js
│   │   ├── blog_controller.js
│   │   ├── exercise_controller.js
│   │   ├── food_controller.js
│   │   ├── meal_controller.js
│   │   └── water_controller.js
│   ├── data/
│   │   ├── blogs_data.js
│   │   └── foods.json
│   ├── repositories/
│   │   ├── blog_repository.js
│   │   ├── exercise_repository.js
│   │   ├── food_repository.js
│   │   ├── meal_repository.js
│   │   ├── user_repository.js
│   │   └── water_repository.js
│   ├── routes/
│   │   ├── auth_routes.js
│   │   ├── blog_routes.js
│   │   ├── exercise_routes.js
│   │   ├── food_routes.js
│   │   ├── meal_routes.js
│   │   └── water_routes.js
│   ├── services/
│   │   ├── auth_service.js
│   │   ├── blog_service.js
│   │   ├── exercise_catalog_service.js
│   │   ├── exercise_service.js
│   │   ├── food_service.js
│   │   ├── meal_service.js
│   │   └── water_service.js
│   ├── utils/
│   │   ├── exercise_catalog_helpers.js
│   │   ├── password.js
│   │   └── token.js
│   ├── app.js
│   └── server.js
├── scripts/
│   ├── seed_blogs.js
│   └── seed_foods.js
├── database/
│   ├── schema.sql
│   └── seed.sql
├── .env.example
├── package.json
└── README.md
```

---

## System Capabilities

| Domain | Capability |
|---|---|
| Authentication | User registration, login, and JWT-based session issuance |
| Food Catalog | Delivery of structured and categorized food data |
| Blog Content | Blog list and detail retrieval |
| Meal Management | Create, retrieve, and delete user-specific meal records |
| Exercise Management | Create, retrieve, and delete exercise records |
| Exercise Catalog | Normalized exercise search with curated results |
| Hydration Tracking | Retrieve and update daily water logs |
| Persistence | PostgreSQL-backed storage for all user-generated data |

---

## Environment Configuration

Create a `.env` file based on `.env.example`.

### Environment Variables

| Variable | Description |
|---|---|
| PORT | Server port |
| DATABASE_URL | PostgreSQL connection string |
| JWT_SECRET | Secret key for JWT signing |

### Example

```env
PORT=3000
DATABASE_URL=postgresql://dailyfuel_user:YOUR_PASSWORD@localhost:5432/daily_fuel_tracker
JWT_SECRET=daily_fuel_tracker_secret_key
```

---

## Database Setup

### Create Database

Create a PostgreSQL database named:

```text
daily_fuel_tracker
```

---

### Apply Schema

Execute the schema file:

```bash
database/schema.sql
```

Use pgAdmin or any PostgreSQL client.

---

### Seed Strategy

| Method | Purpose |
|---|---|
| SQL Seed (`database/seed.sql`) | Reset queries and manual test data |
| Script Seed (`npm run seed:*`) | Load structured JSON datasets |

### Seed Commands

```bash
npm run seed:foods
npm run seed:blogs
```

## Getting Started

### Installation

```bash
npm install
```

---

### Run in Development Mode

```bash
npm run dev
```

---

### Run in Production Mode

```bash
npm start
```

---

### Server

The API will be available at:

```text
http://localhost:3000
```
---

## API Endpoints

### Health

| Method | Endpoint |
|---|---|
| GET | /api/health |

### Authentication

| Method | Endpoint |
|---|---|
| POST | /api/auth/register |
| POST | /api/auth/login |

### Foods

| Method | Endpoint |
|---|---|
| GET | /api/foods |

### Blogs

| Method | Endpoint |
|---|---|
| GET | /api/blogs |
| GET | /api/blogs/:slug |

### Meals

| Method | Endpoint |
|---|---|
| GET | /api/meals?userId=...&date=... |
| POST | /api/meals |
| DELETE | /api/meals/:id |

### Exercises

| Method | Endpoint |
|---|---|
| GET | /api/exercises?userId=...&date=... |
| POST | /api/exercises |
| DELETE | /api/exercises/:id |
| GET | /api/exercises/catalog/search?q=... |

### Water

| Method | Endpoint |
|---|---|
| GET | /api/water?userId=...&date=... |
| PUT | /api/water |

---

## API Behavior

### Authentication Flow

```text
Register
→ Validate full name, email, and password
→ Hash password
→ Create user record
→ Generate JWT
→ Return authenticated user and token

Login
→ Find user by email
→ Compare password hash
→ Generate JWT
→ Return authenticated user and token
```

### Meal Flow

```text
Client sends foodId, mealType, and consumedAt
→ Backend validates payload
→ Meal record is created with user_id and food_id
→ Meal data is persisted in PostgreSQL
→ Meals are retrieved with joined food data
→ Client receives nutrition-aware meal records
```

### Exercise Flow

```text
Client sends name, category, duration, calories, and performedAt
→ Backend validates payload
→ Exercise record is created for the authenticated user
→ Exercise data is persisted in PostgreSQL
→ Records are retrieved per user and per date
```

### Exercise Catalog Flow

```text
Client sends search query
→ Backend loads normalized catalog source
→ Query is matched against curated exercise metadata
→ Turkish-facing exercise results are returned
```

### Water Flow

```text
Client requests water log for user and date
→ Backend checks existing water_log record
→ Existing record is returned or default state is generated
→ Updates are persisted through PUT /api/water
```
---

## Persistence Model

The following records are stored persistently in PostgreSQL:

- users
- meals
- exercises
- water_logs
- blogs
- foods

This persistence model ensures that both system-provided content and user-generated records remain available across application restarts and repeated logins.

## Database Schema

### users

| Column | Description |
|---|---|
| id | Primary key |
| full_name | User full name |
| email | Unique email address |
| password_hash | Hashed password |
| created_at | Record creation timestamp |

### foods

| Column | Description |
|---|---|
| id | Primary key |
| name | Food name |
| category | Food category |
| serving_label | Serving description |
| calories | Calorie value |
| protein | Protein value |
| carbs | Carbohydrate value |
| fat | Fat value |

### meals

| Column | Description |
|---|---|
| id | Primary key |
| user_id | Related user |
| food_id | Related food |
| meal_type | Meal type |
| consumed_at | Consumption datetime |
| created_at | Record creation timestamp |

### exercises

| Column | Description |
|---|---|
| id | Primary key |
| user_id | Related user |
| name | Exercise name |
| category | Exercise category |
| duration_minutes | Duration in minutes |
| burned_calories | Estimated burned calories |
| performed_at | Performance datetime |
| created_at | Record creation timestamp |

### water_logs

| Column | Description |
|---|---|
| id | Primary key |
| user_id | Related user |
| log_date | Water log date |
| consumed_milliliter | Consumed water amount |
| target_milliliter | Daily water target |
| created_at | Record creation timestamp |

### blogs

| Column | Description |
|---|---|
| id | Primary key |
| slug | URL-safe identifier |
| title | Blog title |
| category | Blog category |
| description | Short description |
| cover_color | UI color metadata |
| content | Structured content payload |
| created_at | Record creation timestamp |

---

## Exercise Catalog Design

The exercise catalog is not maintained as a hardcoded mobile-side list.

Instead, the backend provides the following capabilities:

| Capability | Description |
|---|---|
| Normalization | Standardizes exercise naming and search matching |
| Localization | Returns Turkish-facing labels for client presentation |
| Metadata Enrichment | Provides category, intensity, and calories-per-minute context |
| Search-Based Retrieval | Returns filtered exercise results based on query input |

This design keeps the mobile client lightweight while centralizing catalog control in the backend.

## Development Notes

- repositories isolate SQL access from controllers
- services isolate business rules from transport concerns
- `exercise_catalog_helpers.js` contains normalization and metadata rules
- `exercise_catalog_service.js` handles catalog loading, merge, cache, and search behavior
- meal queries join foods to return full nutrition data for the client
- water logs are scoped by both user and date
- the backend and mobile client are maintained as separate repositories

## Tested Flows

| Flow | Status |
|---|---|
| User registration | Implemented |
| User login | Implemented |
| Food retrieval | Implemented |
| Blog list retrieval | Implemented |
| Blog detail retrieval | Implemented |
| Meal add / list / delete | Implemented |
| Exercise add / list / delete | Implemented |
| Exercise catalog search | Implemented |
| Water get / update | Implemented |
| Persistent PostgreSQL-backed reload across repeated logins | Implemented |

---

## Troubleshooting

### PostgreSQL authentication failed

Verify that:

- the PostgreSQL user exists
- the password in `.env` is correct
- the database name matches `daily_fuel_tracker`

---

### API connection refused from mobile client

Verify that:

- the backend process is running
- port `3000` is available
- the mobile app points to the correct base URL

---

### Data exists in database but not visible in app

Verify that:

- the same user account is used
- the selected date matches the stored record date
- the mobile client is calling the correct date-scoped endpoint

---

### Seed data is missing

Run:

```bash
npm run seed:foods
npm run seed:blogs
```

---

### SQL editor warnings

If SQL executes successfully in pgAdmin, warnings are likely caused by IDE SQL dialect parsing rather than actual PostgreSQL errors.

---

## Current Status

| Area | Status |
|---|---|
| PostgreSQL integration | Completed |
| Authentication module | Completed |
| Food catalog delivery | Completed |
| Blog module | Completed |
| Meals module | Completed |
| Exercises module | Completed |
| Exercise catalog search | Completed |
| Water log module | Completed |
| Seed scripts | Completed |
| Mobile integration support | Completed |

### Remaining Work

- production deployment
- environment hardening
- optional middleware expansion
- logging and monitoring improvements

---

## License

MIT