# Daily Fuel Tracker Backend

Node.js + Express.js backend API for the Daily Fuel Tracker mobile application.

The backend is responsible for authentication, food data delivery, blog content delivery, meal persistence, exercise persistence, exercise catalog search, and water log management. All user-generated records are persisted in PostgreSQL.

## Architecture

The backend is structured around a layered architecture:

- **Routes**: endpoint definitions
- **Controllers**: request/response handling
- **Services**: business logic
- **Repositories**: database access
- **Utils**: shared helpers
- **Data**: static or curated source data
- **Scripts**: seed execution layer

The request path is:

```text
Route
→ Controller
→ Service
→ Repository
→ PostgreSQL
→ Response


Runtime Domains
The backend exposes the following domains:

auth
foods
blogs
meals
exercises
exercise catalog search
water
Technologies
Technology	Purpose
Node.js	Runtime
Express.js	HTTP framework
PostgreSQL	Persistent storage
pg	PostgreSQL client
bcryptjs	Password hashing
jsonwebtoken	JWT generation
dotenv	Environment configuration
nodemon	Development server reload

Project Structure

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


Features
user registration
user login
JWT-based session issuance
food catalog delivery
blog list and blog detail delivery
meal creation, listing, and deletion
exercise creation, listing, and deletion
normalized exercise catalog search
daily water log retrieval and update
Environment Variables
Create a .env file based on .env.example.

Example:

PORT=3000
DATABASE_URL=postgresql://dailyfuel_user:YOUR_PASSWORD@localhost:5432/daily_fuel_tracker
JWT_SECRET=daily_fuel_tracker_secret_key

Database Setup
Create the database
Create a PostgreSQL database named:

daily_fuel_tracker
Apply schema
Run:

database/schema.sql
through pgAdmin or another PostgreSQL query tool.

Seed strategy
The project uses two seed approaches.

SQL seed file
database/seed.sql
This file is used for:

reset queries
manual test records
verification queries
Script-based seed
Primary content data is loaded through Node.js seed scripts:

npm run seed:foods
npm run seed:blogs
This approach is used because:

the foods dataset is a large JSON source
blog content includes structured JSONB payloads
script-driven loading is easier to maintain than large inline SQL inserts
Getting Started
Install dependencies
npm install
Start in development mode
npm run dev
Start in normal mode
npm start
The API will run on:

http://localhost:3000


API Endpoints
Health
GET /api/health
Authentication
POST /api/auth/register
POST /api/auth/login
Foods
GET /api/foods
Blogs
GET /api/blogs
GET /api/blogs/:slug
Meals
GET /api/meals?userId=...&date=...
POST /api/meals
DELETE /api/meals/:id
Exercises
GET /api/exercises?userId=...&date=...
POST /api/exercises
DELETE /api/exercises/:id
GET /api/exercises/catalog/search?q=...
Water
GET /api/water?userId=...&date=...
PUT /api/water
API Behavior
Authentication Flow
Register
→ validate email/password/full name
→ hash password
→ create user record
→ generate JWT
→ return user + token
Login
→ find user by email
→ compare password hash
→ generate JWT
→ return user + token
Meal Flow
Client sends foodId + mealType + consumedAt
→ backend creates meal row
→ meal is associated with user_id and food_id
→ meals are queried back with food join data
Exercise Flow
Client sends name + category + duration + calories + performedAt
→ backend creates exercise row
→ exercises are queried per user and per date
Exercise Catalog Flow
Client sends search query
→ backend fetches and caches normalized catalog data
→ query is matched against normalized exercise names
→ curated Turkish exercise results are returned
Water Flow
Client requests user/date water log
→ backend returns existing row if present
→ otherwise returns default water state
→ updates persist with PUT /api/water

Persistence Model
The following records are stored persistently in PostgreSQL:

users
meals
exercises
water_logs
blogs
foods
This ensures that user-generated activity survives application restarts and repeat logins.

Database Schema
users
id
full_name
email
password_hash
created_at
foods
id
name
category
serving_label
calories
protein
carbs
fat
meals
id
user_id
food_id
meal_type
consumed_at
created_at
exercises
id
user_id
name
category
duration_minutes
burned_calories
performed_at
created_at
water_logs
id
user_id
log_date
consumed_milliliter
target_milliliter
created_at
blogs
id
slug
title
category
description
cover_color
content
created_at
Exercise Catalog Design
The exercise catalog is not exposed as a hardcoded mobile-side list.

Instead, the backend provides:

normalized exercise naming
Turkish-facing labels
category / intensity / calories-per-minute metadata
search-based retrieval
This keeps the mobile client lightweight while preserving a controlled and localized catalog layer.

Development Notes
repositories isolate SQL access from controllers
services isolate business rules from transport concerns
exercise_catalog_helpers.js contains normalization and metadata rules
exercise_catalog_service.js performs catalog fetch, merge, cache, and search
meal queries join foods to return complete nutrition data for the client
water logs are date-scoped and user-scoped
the backend and mobile client are maintained as separate repositories
Tested Flows
user registration
user login
food retrieval
blog list retrieval
blog detail retrieval
meal add / list / delete
exercise add / list / delete
exercise catalog search
water get / update
persistent PostgreSQL-backed reload across repeated logins

Troubleshooting
Password authentication failed for PostgreSQL user
Verify that:

the PostgreSQL user exists
the password in .env is correct
the database name matches daily_fuel_tracker
API returns connection refused from mobile client
Verify that:

the backend process is running
port 3000 is available
the mobile app points to the correct base URL
Data exists in database but is not visible in the app
Verify that:

the same user account is logging in
the selected date matches the stored record date
the mobile client is calling the correct date-scoped endpoint
Seed data is missing
Run:

npm run seed:foods
npm run seed:blogs
Schema SQL shows editor warnings
If the SQL executes successfully in pgAdmin, editor warnings are likely caused by SQL dialect parsing in the IDE rather than actual PostgreSQL syntax failures.

Current Status
Core backend development is complete.

Completed areas:

PostgreSQL integration
authentication endpoints
food catalog delivery
blog delivery
meals module
exercises module
exercise catalog normalization and search
water log module
seed scripts
mobile app integration support
Remaining work is mainly operational:

production deployment
environment hardening
optional middleware expansion
logging / monitoring improvements