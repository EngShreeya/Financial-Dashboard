# Finance Dashboard API

Role-based finance backend built with Node.js, Express, MongoDB, and JWT authentication.  
This API provides user authentication, role-based authorization, financial record management, dashboard analytics, and interactive Swagger documentation.

## Features

- JWT-based authentication (`register`, `login`, `me`)
- Role-based access control (`admin`, `analyst`, `viewer`)
- User management with role and status controls
- Financial record CRUD with ownership-based access restrictions
- Filtering and pagination for financial records
- Dashboard analytics using MongoDB aggregation:
  - total income
  - total expense
  - net balance
  - category-wise totals
  - recent 5 transactions
- Centralized error handling with proper HTTP status codes
- Swagger/OpenAPI documentation at `/api-docs`

## Tech Stack

- **Runtime:** Node.js (>=18)
- **Framework:** Express.js
- **Database:** MongoDB + Mongoose
- **Authentication:** JSON Web Tokens (`jsonwebtoken`)
- **Password Hashing:** `bcryptjs`
- **API Docs:** `swagger-jsdoc`, `swagger-ui-express`
- **Development:** `nodemon`

## Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd zorvyn
```

2. Install dependencies:

```bash
npm install
```

3. Create an environment file:

```bash
cp .env.example .env
```

If `.env.example` is not present in your environment, create `.env` manually using the variables listed below.

## Environment Variables

Create a `.env` file in the project root:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/zorvyn
JWT_SECRET=replace-with-a-secure-random-string
JWT_EXPIRES_IN=7d
```

## Running Locally

### Development mode

```bash
npm run dev
```

### Production mode

```bash
npm start
```

Server starts at:

- `http://localhost:3000` (or the value of `PORT`)

Health check endpoint:

- `GET /health`

## API Documentation

Swagger UI is available at:

- [http://localhost:3000/api-docs](http://localhost:3000/api-docs)

It is loaded automatically when the server starts.

## Project Structure

```text
zorvyn/
├─ src/
│  ├─ config/
│  │  ├─ database.js
│  │  └─ swagger.js
│  ├─ controllers/
│  │  ├─ auth.controller.js
│  │  ├─ user.controller.js
│  │  ├─ financialRecord.controller.js
│  │  └─ dashboard.controller.js
│  ├─ middleware/
│  │  ├─ auth.middleware.js
│  │  ├─ authorize.middleware.js
│  │  ├─ asyncHandler.middleware.js
│  │  ├─ validateObjectId.middleware.js
│  │  └─ error.middleware.js
│  ├─ models/
│  │  ├─ User.model.js
│  │  └─ Record.model.js
│  ├─ routes/
│  │  ├─ auth.routes.js
│  │  ├─ user.routes.js
│  │  ├─ financialRecord.routes.js
│  │  └─ dashboard.routes.js
│  ├─ utils/
│  │  └─ jwt.js
│  ├─ app.js
│  └─ server.js
├─ package.json
└─ README.md
```

## Author


