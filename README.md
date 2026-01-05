# InfluCollab Backend - Authentication API

This is the backend API for the InfluCollab website built with Express, TypeScript, MongoDB, and JWT authentication.

## Project Structure

```
src/
├── config/          # Configuration files
├── controllers/     # Request handlers
├── database/        # Database connection
├── dtos/            # Data Transfer Objects with Zod validation
├── errors/          # Custom error classes
├── models/          # Mongoose schemas
├── repositories/    # Data access layer
├── routes/          # Route definitions
├── services/        # Business logic
├── types/           # TypeScript type definitions
└── utils/           # Utility functions
```

## Installation

```bash
npm install
```

## Environment Variables

Create a `.env` file in the root directory:

```dotenv
NODE_ENV=development
PORT=5050
MONGO_URI=mongodb://localhost:27017/influcollab_db
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
```

## Running the Server

### Development

```bash
npm run dev
```

### Production

```bash
npm run build
npm start
```

## API Endpoints

### Authentication

#### Register User
- **Endpoint**: `POST /api/auth/register`
- **Request Body**:
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```
- **Response**:
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "token": "eyJhbGc...",
    "user": {
      "_id": "...",
      "email": "user@example.com",
      "role": "user",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  }
}
```

#### Login User
- **Endpoint**: `POST /api/auth/login`
- **Request Body**:
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```
- **Response**:
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGc...",
    "user": {
      "_id": "...",
      "email": "user@example.com",
      "role": "user",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  }
}
```

## Features

- ✅ User Registration with email validation
- ✅ Unique email constraint enforcement
- ✅ Password hashing using bcrypt
- ✅ JWT token generation
- ✅ Login with password verification
- ✅ User role management (user/admin)
- ✅ Zod schema validation for DTOs
- ✅ Clean architecture with separation of concerns
- ✅ Global error handling
- ✅ MongoDB integration with Mongoose

## Tech Stack

- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: bcrypt
- **Validation**: Zod
- **Environment Variables**: dotenv

## Validation Rules

### Register
- Email: Must be a valid email format
- Password: Minimum 6 characters

### Login
- Email: Must be a valid email format
- Password: Required field

## Error Handling

All errors are handled globally and return consistent error responses:

```json
{
  "success": false,
  "message": "Error message"
}
```

For validation errors:
```json
{
  "success": false,
  "message": "Validation error",
  "errors": [
    {
      "path": "email",
      "message": "Invalid email format"
    }
  ]
}
```

## Postman Testing

Import the provided Postman collection to test all endpoints.

1. Register endpoint: Test user registration with valid/invalid emails
2. Login endpoint: Test login with correct/incorrect credentials
3. Validation testing: Test DTO validation with incomplete data

## Notes

- Passwords are hashed using bcrypt with 10 salt rounds
- JWT tokens expire in 7 days
- All user emails are stored in lowercase for consistency
- The `role` field defaults to 'user' and can be 'user' or 'admin'
