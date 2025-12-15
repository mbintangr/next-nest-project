# Backend API Documentation

## Overview

This document provides comprehensive documentation for all API endpoints available in the FEBE Integration Backend. The backend is built using NestJS with TypeScript, Prisma ORM, and SQLite database. It includes authentication and note management functionality.

### Base URL
- **Development**: `http://localhost:3000`
- **Production**: (Configure based on deployment environment)

### Authentication
All routes except for authentication endpoints require JWT token authentication. Include the token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

### CORS Configuration
- **Origin**: `http://localhost:3001` (Frontend URL)
- **Methods**: `GET`, `POST`, `PUT`, `DELETE`, `OPTIONS`
- **Headers**: `Content-Type`, `Authorization`
- **Credentials**: Enabled

### cURL Examples
All cURL examples assume the base URL is `http://localhost:3000`. Replace `<your-jwt-token>` with your actual JWT token when required.

---

## API Endpoints

### 1. Root Endpoint

#### GET /
- **Description**: Basic health check endpoint
- **Authentication**: Not required
- **cURL Example**:
  ```bash
  curl -X GET http://localhost:3000
  ```
- **Response**: Simple greeting message

**Example Response:**
```json
{
  "message": "Hello World!"
}
```

---

## Authentication Endpoints

### 2. User Registration

#### POST /auth/register
- **Description**: Register a new user account
- **Authentication**: Not required
- **cURL Example**:
  ```bash
  curl -X POST http://localhost:3000/auth/register \
    -H "Content-Type: application/json" \
    -d '{
      "email": "user@example.com",
      "password": "password123"
    }'
  ```
- **Request Body**:
  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```

**Validation Rules:**
- `email`: Must be a valid email address
- `password`: Must be at least 6 characters long

**Success Response (201):**
```json
{
  "message": "User registered successfully",
  "user": {
    "id": 1,
    "email": "user@example.com"
  },
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Error Responses:**
- **400 Bad Request**: Invalid input data
- **409 Conflict**: User with this email already exists

---

### 3. User Login

#### POST /auth/login
- **Description**: Authenticate user and return JWT token
- **Authentication**: Not required
- **cURL Example**:
  ```bash
  curl -X POST http://localhost:3000/auth/login \
    -H "Content-Type: application/json" \
    -d '{
      "email": "user@example.com",
      "password": "password123"
    }'
  ```
- **Request Body**:
  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```

**Validation Rules:**
- `email`: Must be a valid email address
- `password`: Must not be empty

**Success Response (200):**
```json
{
  "message": "Login successful",
  "user": {
    "id": 1,
    "email": "user@example.com"
  },
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Error Responses:**
- **400 Bad Request**: Invalid input data
- **401 Unauthorized**: Invalid credentials

---

## Notes Endpoints

All notes endpoints require JWT authentication and are scoped to the authenticated user.

### 4. Create Note

#### POST /notes
- **Description**: Create a new note
- **Authentication**: Required (JWT)
- **cURL Example**:
  ```bash
  curl -X POST http://localhost:3000/notes \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer <your-jwt-token>" \
    -d '{
      "title": "My Note Title",
      "content": "This is the content of my note"
    }'
  ```
- **Request Body**:
  ```json
  {
    "title": "My Note Title",
    "content": "This is the content of my note"
  }
  ```

**Validation Rules:**
- `title`: Must be a non-empty string
- `content`: Must be a non-empty string

**Success Response (201):**
```json
{
  "id": 1,
  "title": "My Note Title",
  "content": "This is the content of my note",
  "createdAt": "2025-01-15T10:30:00.000Z",
  "updatedAt": "2025-01-15T10:30:00.000Z",
  "userId": 1
}
```

**Error Responses:**
- **400 Bad Request**: Invalid input data
- **401 Unauthorized**: Authentication required
- **500 Internal Server Error**: Database error

---

### 5. Get All Notes

#### GET /notes
- **Description**: Retrieve all notes for the authenticated user
- **Authentication**: Required (JWT)
- **cURL Example**:
  ```bash
  curl -X GET http://localhost:3000/notes \
    -H "Authorization: Bearer <your-jwt-token>"
  ```
- **Query Parameters**: None
- **Response**: Array of notes ordered by creation date (newest first)

**Success Response (200):**
```json
[
  {
    "id": 1,
    "title": "My First Note",
    "content": "This is my first note",
    "createdAt": "2025-01-15T10:30:00.000Z",
    "updatedAt": "2025-01-15T10:30:00.000Z",
    "userId": 1
  },
  {
    "id": 2,
    "title": "My Second Note",
    "content": "This is my second note",
    "createdAt": "2025-01-14T09:15:00.000Z",
    "updatedAt": "2025-01-14T09:15:00.000Z",
    "userId": 1
  }
]
```

**Error Responses:**
- **401 Unauthorized**: Authentication required

---

### 6. Get Single Note

#### GET /notes/:id
- **Description**: Retrieve a specific note by ID
- **Authentication**: Required (JWT)
- **cURL Example**:
  ```bash
  curl -X GET http://localhost:3000/notes/1 \
    -H "Authorization: Bearer <your-jwt-token>"
  ```
- **Path Parameters**:
  - `id`: Note ID (number)
- **Response**: Single note object

**Success Response (200):**
```json
{
  "id": 1,
  "title": "My Note Title",
  "content": "This is the content of my note",
  "createdAt": "2025-01-15T10:30:00.000Z",
  "updatedAt": "2025-01-15T10:30:00.000Z",
  "userId": 1
}
```

**Error Responses:**
- **401 Unauthorized**: Authentication required
- **403 Forbidden**: User does not have permission to access this note
- **404 Not Found**: Note with the specified ID does not exist

---

### 7. Update Note

#### PUT /notes/:id
- **Description**: Update an existing note
- **Authentication**: Required (JWT)
- **cURL Example**:
  ```bash
  curl -X PUT http://localhost:3000/notes/1 \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer <your-jwt-token>" \
    -d '{
      "title": "Updated Note Title",
      "content": "Updated note content"
    }'
  ```
- **Path Parameters**:
  - `id`: Note ID (number)
- **Request Body**:
  ```json
  {
    "title": "Updated Note Title",
    "content": "Updated note content"
  }
  ```

**Validation Rules:**
- `title`: Optional string (if provided, must be non-empty)
- `content`: Optional string (if provided, must be non-empty)

**Success Response (200):**
```json
{
  "id": 1,
  "title": "Updated Note Title",
  "content": "Updated note content",
  "createdAt": "2025-01-15T10:30:00.000Z",
  "updatedAt": "2025-01-15T11:00:00.000Z",
  "userId": 1
}
```

**Error Responses:**
- **400 Bad Request**: Invalid input data
- **401 Unauthorized**: Authentication required
- **403 Forbidden**: User does not have permission to access this note
- **404 Not Found**: Note with the specified ID does not exist

---

### 8. Delete Note

#### DELETE /notes/:id
- **Description**: Delete a specific note
- **Authentication**: Required (JWT)
- **Path Parameters**:
  - `id`: Note ID (number)
- **Response**: Success message

**Success Response (200):**
```json
{
  "message": "Note deleted successfully"
}
```

**Error Responses:**
- **401 Unauthorized**: Authentication required
- **403 Forbidden**: User does not have permission to access this note
- **404 Not Found**: Note with the specified ID does not exist

---

## Data Models

### User Model
```typescript
interface User {
  id: number;
  email: string;
  password: string;
  createdAt: Date;
  notes: Note[];
}
```

### Note Model
```typescript
interface Note {
  id: number;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
  userId: number;
  user: User;
}
```

## Error Handling

The API uses standard HTTP status codes and returns error responses in JSON format:

### Common Error Responses

#### 400 Bad Request
```json
{
  "message": "Validation failed",
  "errors": ["email must be a valid email address"]
}
```

#### 401 Unauthorized
```json
{
  "message": "Authentication required"
}
```

#### 403 Forbidden
```json
{
  "message": "You do not have permission to access this resource"
}
```

#### 404 Not Found
```json
{
  "message": "Resource not found"
}
```

#### 409 Conflict
```json
{
  "message": "User with this email already exists"
}
```

#### 500 Internal Server Error
```json
{
  "message": "Internal server error"
}
```

## Security Features

### Password Hashing
- Passwords are hashed using bcrypt with a salt round of 10
- Never store plain text passwords

### JWT Authentication
- JWT tokens expire after 1 day
- Tokens contain user ID and email claims
- Tokens must be included in the Authorization header

### Input Validation
- All inputs are validated using class-validator decorators
- Validation pipes are globally enabled
- Whitelist is enforced to prevent unknown properties

### Data Ownership
- Users can only access their own notes
- Ownership is verified before any note operations

## Development Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation
```bash
cd backend
npm install
```

### Running the Application
```bash
# Development mode
npm run start

# Watch mode for development
npm run start:dev

# Production mode
npm run start:prod
```

### Database
- Uses SQLite with Prisma ORM
- Database file: `backend/prisma/dev.db`
- Run migrations: `npx prisma migrate dev`

## Testing

```bash
# Run unit tests
npm test

# Run end-to-end tests
npm run test:e2e
```

## Environment Variables

The following environment variables can be configured:

- `PORT`: Server port (default: 3000)
- `JWT_SECRET`: JWT signing secret (required)
- `DATABASE_URL`: Database connection string (default: SQLite)

## API Versioning

This API uses URL versioning: `/api/v1/` (currently implemented as `/` for v1)

## Rate Limiting

Rate limiting is not currently implemented but can be added for production environments.

## CORS Configuration

CORS is configured to allow requests from `http://localhost:3001` (frontend) with specific methods and headers.