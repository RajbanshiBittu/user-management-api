# User Management API

A lightweight and efficient RESTful API for managing user data, built with **Node.js**, **Express.js**, and **SQLite**. This project follows clean architecture principles with a layered structure (Controllers, Services, Repositories) for maintainability and scalability.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js 5.2.1
- **Database:** SQLite3 6.0.1
- **Configuration:** Dotenv 17.3.1
- **Development:** Nodemon 3.1.14
- **Module System:** ES Modules (import/export)

## Features

**Complete User Management System**

- ✅ Retrieve all users with advanced search and sorting capabilities
- ✅ Fetch user details by ID
- ✅ Create new users with validation
- ✅ Update existing user information
- ✅ Delete users from the database
- ✅ Built-in error handling and validation
- ✅ Clean, modular architecture
- ✅ No external database setup required

## Folder Structure

```
User_Management_API/
│
├── app.js                          # Express app setup and middleware
├── server.js                        # Server entry point
├── package.json                     # Project dependencies
├── .env                             # Environment variables
├── .gitignore                       # Git ignore rules
├── users.db                         # SQLite database (auto-generated)
│
├── config/
│   └── db.config.js                 # Database connection & initialization
│
├── controllers/
│   └── user.controller.js           # Request handlers for user endpoints
│
├── services/
│   └── user.services.js             # Business logic & validation
│
├── repository/
│   └── user.repository.js           # Data access layer & queries
│
├── route/
│   └── user.route.js                # API route definitions
│
└── utils/
    └── errorHandler.js              # Global error handling middleware
```

### Architecture Layers

- **Controllers:** Handle incoming HTTP requests and responses
- **Services:** Implement business logic, validation, and error handling
- **Repositories:** Execute database queries and data persistence
- **Config:** Manage database setup and configuration
- **Utils:** Provide utility functions like error handling

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation

1. **Clone the repository**

```bash
git clone <repository-url>
cd User_Management_API
```

2. **Install dependencies**

```bash
npm install
```

3. **Create environment file**

```bash
# Create a .env file in the root directory
# Add the following (optional - defaults to port 3000):
PORT=3000
```

4. **Start the server**

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The API will be available at `http://localhost:PORT`

## Run Instructions

### Development Mode (Recommended)

```bash
npm run dev
```

Uses **Nodemon** to automatically restart the server when files change.

### Production Mode

```bash
npm start
```

Runs the server without auto-reload.

### Default Port

The server runs on **port 3000** by default. Set the `PORT` environment variable in `.env` to use a different port.

## API Endpoints

All endpoints are prefixed with `/api/v1`

### User Endpoints

| Method | Endpoint         | Description                      |
|--------|------------------|----------------------------------|
| GET    | `/users`         | Fetch all users (with filters)   |
| GET    | `/users/:id`     | Get user by ID                   |
| POST   | `/users`         | Create a new user                |
| PUT    | `/users/:id`     | Update user information          |
| DELETE | `/users/:id`     | Delete a user                    |

## Example Requests

### 1. Get All Users

```bash
curl -X GET "http://localhost:3000/api/v1/users"
```

**Response (200 OK):**

```json
[
  {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "age": 28,
    "created_at": "2024-03-22 10:30:00"
  },
  {
    "id": 2,
    "name": "Jane Smith",
    "email": "jane@example.com",
    "age": 25,
    "created_at": "2024-03-22 11:15:00"
  }
]
```

### 2. Get All Users with Search

```bash
curl -X GET "http://localhost:3000/api/v1/users?search=john"
```

### 3. Get All Users with Sorting

```bash
curl -X GET "http://localhost:3000/api/v1/users?sort=name&order=DESC"
```

### 4. Get User by ID

```bash
curl -X GET "http://localhost:3000/api/v1/users/1"
```

**Response (200 OK):**

```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "age": 28,
  "created_at": "2024-03-22 10:30:00"
}
```

### 5. Create User

```bash
curl -X POST "http://localhost:3000/api/v1/users" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Alice Johnson",
    "email": "alice@example.com",
    "age": 30
  }'
```

**Request Body:**

```json
{
  "name": "Alice Johnson",
  "email": "alice@example.com",
  "age": 30
}
```

**Response (201 Created):**

```json
{
  "message": "User created successfully",
  "user": {
    "id": 3,
    "name": "Alice Johnson",
    "email": "alice@example.com",
    "age": 30
  }
}
```

### 6. Update User

```bash
curl -X PUT "http://localhost:3000/api/v1/users/1" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Updated",
    "email": "john.updated@example.com",
    "age": 29
  }'
```

**Request Body:**

```json
{
  "name": "John Updated",
  "email": "john.updated@example.com",
  "age": 29
}
```

**Response (200 OK):**

```json
{
  "message": "users data updated successfully",
  "user": {
    "updated": 1
  }
}
```

### 7. Delete User

```bash
curl -X DELETE "http://localhost:3000/api/v1/users/1"
```

**Response (200 OK):**

```json
{
  "message": "User data deleted",
  "user": {
    "deleted": 1
  }
}
```

## Database

### SQLite Database

- **File:** `users.db` (auto-created in root directory)
- **Setup:** Automatic - no external database server required
- **Table:** `users`

### Users Table Schema

```sql
CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    age INTEGER,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

### Table Fields

| Field      | Type     | Description                          |
|------------|----------|--------------------------------------|
| id         | INTEGER  | Primary key, auto-incrementing       |
| name       | TEXT     | User's full name (required)          |
| email      | TEXT     | User's email address (required, unique) |
| age        | INTEGER  | User's age (optional)                |
| created_at | DATETIME | Timestamp of record creation         |

## Notes

- **No External Database Setup:** SQLite database is file-based and automatically initialized when the server starts
- **Database File:** `users.db` is created in the root directory (add to `.gitignore`)
- **Email Uniqueness:** Email field has a UNIQUE constraint to prevent duplicate entries
- **Auto-Timestamps:** `created_at` field is automatically set to the current timestamp
- **Validation:** Name and email are required fields; age is optional
- **Error Handling:** All endpoints include comprehensive error handling with meaningful error messages

