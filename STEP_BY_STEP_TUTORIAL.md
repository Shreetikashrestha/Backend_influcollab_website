# 🎯 NEXT STEPS - Step by Step Tutorial

## ✅ What We've Completed

Your backend is now fully set up with:
- ✅ Clean architecture pattern
- ✅ User registration with validation
- ✅ User login with JWT
- ✅ Password hashing
- ✅ Role field in user model
- ✅ Zod DTO validation
- ✅ Global error handling
- ✅ TypeScript compilation successful

---

## 🚀 STEP 1: Start MongoDB

**Before running the server, MongoDB must be running!**

### Option A: MongoDB Running Locally

```bash
# Check if MongoDB is installed
mongod --version

# Start MongoDB
mongod
```

### Option B: MongoDB via Homebrew (macOS)

```bash
# Install (if not already installed)
brew tap mongodb/brew
brew install mongodb-community

# Start service
brew services start mongodb-community

# Stop service (when done)
brew services stop mongodb-community
```

### Option C: MongoDB via Docker

```bash
# Start MongoDB in Docker
docker run -d -p 27017:27017 --name influcollab-mongodb mongo:latest

# Stop when done
docker stop influcollab-mongodb
```

**✅ MongoDB is ready when you see no connection errors.**

---

## 🎬 STEP 2: Start the Backend Server

### In Your Backend Directory

```bash
# Navigate to backend folder
cd /Users/shreetikashrestha/Desktop/AlbertSirProject/Backend_influcollab_website

# Run development server
npm run dev
```

### ✅ Expected Output:
```
✅ MongoDB connected successfully
🚀 Server is running on http://localhost:5050
Environment: development
```

**🎉 If you see this, your server is running!**

---

## 📮 STEP 3: Test with Postman

### 3.1: Open Postman and Import Collection

1. Open **Postman** application
2. Click **Import** button (top left)
3. Choose **Upload Files** tab
4. Select `Postman_Collection.json` from your backend folder
5. Click **Import**

### ✅ You should see collection: "InfluCollab Authentication API"

---

## 🧪 STEP 4: Run Tests (In This Order)

### Test 1: Health Check ✅

**Click:** Health Check → Send

```
Expected: 200 OK
{
  "status": "OK",
  "message": "Server is running",
  "timestamp": "2024-01-05T..."
}
```

### Test 2: Register First User ✅

**Click:** Register User - Success → Send

```
Body sends:
{
  "email": "john@example.com",
  "password": "password123"
}

Expected: 201 Created
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "_id": "...",
      "email": "john@example.com",
      "role": "user",
      "createdAt": "...",
      "updatedAt": "..."
    }
  }
}
```

### ✅ Success! First user created.

**Copy the token to clipboard - you'll use it later!**

---

## ✔️ STEP 5: Test Validation Errors

### Test 3: Invalid Email Format ❌

**Click:** Register User - Invalid Email → Send

```
Body sends:
{
  "email": "invalid-email",
  "password": "password123"
}

Expected: 400 Bad Request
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

### ✅ DTO validation working!

---

### Test 4: Short Password ❌

**Click:** Register User - Short Password → Send

```
Body sends:
{
  "email": "user@example.com",
  "password": "123"
}

Expected: 400 Bad Request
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

### ✅ Password validation working!

---

### Test 5: Duplicate Email ❌

**Click:** Register User - Duplicate Email → Send

```
Body sends:
{
  "email": "john@example.com",
  "password": "password123"
}

Expected: 400 Bad Request
{
  "success": false,
  "message": "Email already registered"
}
```

### ✅ Unique email constraint working!

---

## 🔓 STEP 6: Test Login

### Test 6: Login with Correct Credentials ✅

**Click:** Login User - Success → Send

```
Body sends:
{
  "email": "john@example.com",
  "password": "password123"
}

Expected: 200 OK
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "_id": "...",
      "email": "john@example.com",
      "role": "user",
      "createdAt": "...",
      "updatedAt": "..."
    }
  }
}
```

### ✅ Login successful!

---

### Test 7: Login with Wrong Password ❌

**Click:** Login User - Wrong Password → Send

```
Body sends:
{
  "email": "john@example.com",
  "password": "wrongpassword"
}

Expected: 401 Unauthorized
{
  "success": false,
  "message": "Invalid email or password"
}
```

### ✅ Password verification working!

---

### Test 8: Login with Non-existent Email ❌

**Click:** Login User - Non-existent Email → Send

```
Body sends:
{
  "email": "nonexistent@example.com",
  "password": "password123"
}

Expected: 401 Unauthorized
{
  "success": false,
  "message": "Invalid email or password"
}
```

### ✅ Email verification working!

---

## 🗂️ STEP 7: Verify Data in MongoDB

### 7.1: Open MongoDB

```bash
# In a new terminal
mongo

# Or use MongoDB Compass GUI application
```

### 7.2: Check Database

```bash
# Use database
use influcollab_db

# View all users
db.users.find()

# Or pretty print
db.users.find().pretty()
```

### ✅ You should see:

```javascript
{
  _id: ObjectId("..."),
  email: "john@example.com",
  password: "$2b$10$hashedpasswordhere...", // ← HASHED!
  role: "user",                             // ← ROLE FIELD!
  createdAt: ISODate("..."),
  updatedAt: ISODate("...")
}
```

**✅ Verify:**
- ✅ Email is lowercase
- ✅ Password is hashed (starts with $2b$10$)
- ✅ Role defaults to 'user'

---

## 🎥 STEP 8: Record Postman Demo Video

**Duration: 2-5 minutes**

### What to Record:

#### Part 1: Setup (0:00-0:15)
- Show terminal with "Server is running"
- Show Postman with collection imported

#### Part 2: Successful Flows (0:15-1:30)
- Health check endpoint
- Registration with valid data
- Show JWT token in response
- Login with correct credentials
- Show JWT token in response

#### Part 3: Validation Testing (1:30-2:30)
- Invalid email format (DTO validation)
- Short password (DTO validation)
- Duplicate email (business logic)
- Wrong password (authentication)
- Non-existent email (authentication)

#### Part 4: Database Verification (2:30-3:00)
- Open MongoDB/Compass
- Show user document
- Highlight: hashed password, role field, timestamps

#### Part 5: Summary (3:00-3:15)
- Show code architecture (open folders)
- Explain clean architecture layers

**Total: 3-3:15 minutes ✅**

---

## 🌿 STEP 9: Git Setup & Commit

### 9.1: Initialize Git Repository

```bash
# Check current status
git status

# Add all files
git add .

# Create initial commit
git commit -m "feat: Initialize backend authentication system

Features:
- User registration with email validation
- User login with JWT authentication
- Password hashing using bcrypt (10 salt rounds)
- Zod schema validation for DTOs
- Mongoose user model with role field (user/admin)
- Clean architecture pattern implementation
- Global error handling middleware
- MongoDB integration

Endpoints:
- POST /api/auth/register
- POST /api/auth/login
- GET /api/health"
```

### 9.2: Create Sprint Branch

```bash
# Create new branch from main
git checkout -b sprint-1

# Verify you're on the branch
git branch

# You should see:
# main
# * sprint-1
```

### 9.3: View Commit History

```bash
# See commit history
git log --oneline

# You should see your commits
```

---

## ☁️ STEP 10: Push to GitHub

### 10.1: Connect to GitHub (if not already done)

```bash
# Check if remote is configured
git remote -v

# If not configured, add remote
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
```

### 10.2: Push to GitHub

```bash
# Push sprint-1 branch
git push -u origin sprint-1

# Push main branch (if you have it)
git push -u origin main
```

### ✅ Check GitHub:
- [ ] You should see `sprint-1` branch on GitHub
- [ ] All commits visible
- [ ] Code uploaded successfully

---

## 📋 FINAL CHECKLIST

Before submission, verify:

### Code Quality
- [ ] All TypeScript compiles without errors
- [ ] Clean architecture pattern followed
- [ ] DTOs use Zod for validation
- [ ] Error handling is consistent

### Functionality
- [ ] Registration works with valid email
- [ ] Registration fails with invalid email
- [ ] Password is hashed (visible in MongoDB)
- [ ] Login works with correct credentials
- [ ] Login fails with wrong password
- [ ] Email is unique (duplicate registration fails)
- [ ] Role field defaults to 'user'
- [ ] JWT token is generated on registration/login

### Database
- [ ] MongoDB connected successfully
- [ ] Users collection created
- [ ] User documents have all required fields
- [ ] Passwords are hashed
- [ ] Email is unique
- [ ] Role field is present

### Documentation
- [ ] README.md complete
- [ ] TESTING_GUIDE.md provides step-by-step instructions
- [ ] PROJECT_SUMMARY.md documents architecture

### Git & GitHub
- [ ] Initial commit made
- [ ] Sprint-1 branch created
- [ ] Code pushed to GitHub
- [ ] Branches visible on GitHub

### Testing
- [ ] Postman collection imported
- [ ] All 8+ tests pass
- [ ] Video recorded (2-5 minutes)
- [ ] Video shows both success and validation errors

---

## 🎓 LEARNING OUTCOMES

By completing this sprint, you've learned:

✅ **Backend Development**
- Express.js with TypeScript
- RESTful API design
- Clean architecture pattern

✅ **Database**
- MongoDB & Mongoose
- Schema design with validation
- Indexing for performance

✅ **Security**
- Password hashing with bcrypt
- JWT token generation
- Input validation

✅ **API Design**
- DTOs for request validation
- Consistent error responses
- HTTP status codes

✅ **Testing**
- API testing with Postman
- Business logic validation
- Edge case testing

✅ **Version Control**
- Git workflow
- Branch management
- Commit history

---

## 🚀 YOU'RE READY!

Your backend is production-ready for this sprint. All requirements met:

✅ User registration with validation  
✅ User login with JWT  
✅ Password hashing  
✅ Role field in user model  
✅ DTO validation with Zod  
✅ Clean architecture  
✅ Postman testing  
✅ Git repository setup  

**Ready for submission! 🎉**
