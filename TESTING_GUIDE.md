# Backend Setup & Testing Tutorial - Step by Step

## ✅ Part 1: Compilation (COMPLETED)

All TypeScript errors have been fixed:
- ✅ JWT signing with proper `SignOptions` type
- ✅ MongoDB connection properly typed
- ✅ CORS types installed
- ✅ Build successful - `dist/` folder created

---

## 🚀 Part 2: Start MongoDB (Before Running Server)

### Step 1: Ensure MongoDB is Running

MongoDB must be running on your machine for the backend to work.

**On macOS (if installed via Homebrew):**
```bash
# Start MongoDB
brew services start mongodb-community

# Verify MongoDB is running
mongo --version
```

**Or run MongoDB in Docker:**
```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

**Or start MongoDB manually:**
```bash
mongod
```

---

## 🎯 Part 3: Start the Backend Server

### Step 2: Run the Development Server

Open a terminal in the backend directory and run:

```bash
npm run dev
```

**Expected Output:**
```
✅ MongoDB connected successfully
🚀 Server is running on http://localhost:5050
Environment: development
```

---

## 📮 Part 4: Test with Postman

### Step 3: Import Postman Collection

1. Open **Postman**
2. Click **Import** → **Upload Files**
3. Select `Postman_Collection.json` from the backend folder
4. The collection will be imported with all test cases

### Step 4: Test Each Endpoint (In Order)

#### **Test 1: Health Check** (Verify server is running)
- **Endpoint:** `GET http://localhost:5050/api/health`
- **Expected Response:**
```json
{
  "status": "OK",
  "message": "Server is running",
  "timestamp": "2024-01-05T10:30:00.000Z"
}
```

#### **Test 2: Register User - Success**
- **Endpoint:** `POST http://localhost:5050/api/auth/register`
- **Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```
- **Expected Response:** ✅ 201 Created
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "email": "john@example.com",
      "role": "user",
      "createdAt": "2024-01-05T10:30:00.000Z",
      "updatedAt": "2024-01-05T10:30:00.000Z"
    }
  }
}
```

#### **Test 3: Register User - Invalid Email**
- **Endpoint:** `POST http://localhost:5050/api/auth/register`
- **Request Body:**
```json
{
  "email": "invalid-email",
  "password": "password123"
}
```
- **Expected Response:** ❌ 400 Bad Request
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

#### **Test 4: Register User - Short Password**
- **Endpoint:** `POST http://localhost:5050/api/auth/register`
- **Request Body:**
```json
{
  "email": "user@example.com",
  "password": "123"
}
```
- **Expected Response:** ❌ 400 Bad Request (Validation Error)
```json
{
  "success": false,
  "message": "Validation error",
  "errors": [
    {
      "path": "password",
      "message": "Password must be at least 6 characters"
    }
  ]
}
```

#### **Test 5: Register User - Duplicate Email**
- **Endpoint:** `POST http://localhost:5050/api/auth/register`
- **Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```
- **Expected Response:** ❌ 400 Bad Request
```json
{
  "success": false,
  "message": "Email already registered"
}
```

#### **Test 6: Login User - Success**
- **Endpoint:** `POST http://localhost:5050/api/auth/login`
- **Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```
- **Expected Response:** ✅ 200 OK
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "email": "john@example.com",
      "role": "user",
      "createdAt": "2024-01-05T10:30:00.000Z",
      "updatedAt": "2024-01-05T10:30:00.000Z"
    }
  }
}
```

#### **Test 7: Login User - Wrong Password**
- **Endpoint:** `POST http://localhost:5050/api/auth/login`
- **Request Body:**
```json
{
  "email": "john@example.com",
  "password": "wrongpassword"
}
```
- **Expected Response:** ❌ 401 Unauthorized
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

#### **Test 8: Login User - Non-existent Email**
- **Endpoint:** `POST http://localhost:5050/api/auth/login`
- **Request Body:**
```json
{
  "email": "nonexistent@example.com",
  "password": "password123"
}
```
- **Expected Response:** ❌ 401 Unauthorized
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

---

## 📋 Part 5: DTO Validation Testing

### Business Logic Validation Flow:

1. **Registration Validation:**
   - Email format validation (Zod)
   - Password length validation (Zod)
   - Unique email check (Database)
   - Password hashing (bcrypt - 10 salt rounds)
   - User role default (set to 'user')

2. **Login Validation:**
   - Email format validation (Zod)
   - Email existence check (Database)
   - Password comparison (bcrypt)
   - JWT token generation (7 days expiry)

---

## 🔐 Part 6: Understanding the Architecture

### Clean Architecture Layers:

1. **Controllers** (`src/controllers/auth.controller.ts`)
   - Handles HTTP requests/responses
   - Calls services for business logic

2. **Services** (`src/services/user.service.ts`)
   - Contains business logic
   - Manages password hashing & JWT generation
   - Validates unique email constraint

3. **Repositories** (`src/repositories/user.repository.ts`)
   - Data access layer
   - Queries MongoDB

4. **Models** (`src/models/user.model.ts`)
   - Mongoose schema definition
   - Email validation regex
   - Role enum (user/admin)

5. **DTOs** (`src/dtos/user.dto.ts`)
   - Zod schemas for validation
   - Type definitions for requests

6. **Error Handling** (`src/errors/http-error.ts`)
   - Custom error class for consistent responses

---

## 🌿 Part 7: Create Git Branch & Commit

### Step 5: Initialize Git & Create Sprint Branch

```bash
# Check git status
git status

# Add all files
git add .

# Create initial commit
git commit -m "feat: Initialize backend with authentication

- Set up Express with TypeScript
- Implemented user registration with email validation
- Implemented user login with JWT authentication
- Created Mongoose user model with role field
- Added Zod validation for DTOs
- Set up clean architecture structure
- Added global error handling"

# Create sprint-1 branch
git checkout -b sprint-1

# View branches
git branch -a
```

---

## 📸 Part 8: Record Postman Demo Video

### Recommended Recording Steps:

1. **Setup Screen (0:00-0:10)**
   - Show Postman collection imported
   - Show backend running in terminal

2. **Health Check (0:10-0:20)**
   - Run health check endpoint
   - Show successful response

3. **Registration Flow (0:20-1:00)**
   - Test valid registration
   - Show JWT token in response
   - Test invalid email (DTO validation)
   - Test short password (DTO validation)
   - Test duplicate email (business logic)

4. **Login Flow (1:00-1:40)**
   - Test successful login
   - Show JWT token in response
   - Test wrong password
   - Test non-existent email

5. **Database Verification (1:40-2:00)**
   - Show MongoDB with saved user
   - Verify password is hashed
   - Verify role field is set to 'user'

---

## ✅ Checklist Before Submission

- [ ] MongoDB is running
- [ ] Backend server starts without errors
- [ ] All Postman tests pass
- [ ] DTO validation is working (invalid inputs rejected)
- [ ] JWT tokens are generated on successful registration/login
- [ ] Password is hashed in database (visible in MongoDB)
- [ ] Role field defaults to 'user'
- [ ] All code follows clean architecture
- [ ] Git branch 'sprint-1' is created
- [ ] Code is committed with meaningful messages
- [ ] Postman demo video recorded (2-5 minutes)

---

## 🚀 Next Steps After This Sprint

1. **Add JWT Middleware** - Protect routes with authentication
2. **Add User Profile Endpoint** - GET /api/auth/me
3. **Add Logout Endpoint** - Invalidate tokens
4. **Add Role-based Access Control** - Admin vs User permissions
5. **Add Email Verification** - Send confirmation emails
6. **Add Password Reset** - Forgot password flow
7. **Connect Frontend** - Integrate with Next.js frontend
8. **Deploy Backend** - Deploy to production server

---

**All errors fixed! Ready to test! 🎉**
