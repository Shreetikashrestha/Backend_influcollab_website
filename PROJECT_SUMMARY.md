# Backend Project Structure & Summary

## 📁 Complete Project Structure

```
Backend_influcollab_website/
├── src/
│   ├── index.ts                          # Main server entry point
│   ├── config/
│   │   └── index.ts                      # Environment configuration
│   ├── database/
│   │   └── mongodb.ts                    # MongoDB connection
│   ├── models/
│   │   └── user.model.ts                 # Mongoose User schema (with role field)
│   ├── dtos/
│   │   └── user.dto.ts                   # Zod schemas for validation
│   ├── types/
│   │   └── user.type.ts                  # TypeScript interfaces
│   ├── services/
│   │   └── user.service.ts               # Business logic (password hashing, JWT)
│   ├── repositories/
│   │   └── user.repository.ts            # Data access layer
│   ├── controllers/
│   │   └── auth.controller.ts            # Request handlers
│   ├── routes/
│   │   └── auth.route.ts                 # Route definitions
│   ├── errors/
│   │   └── http-error.ts                 # Custom error class
│   └── utils/                            # Utility functions (for future use)
│
├── dist/                                 # Compiled JavaScript (generated)
├── node_modules/                         # Dependencies
├── .env                                  # Environment variables (don't commit)
├── .env.example                          # Example environment variables
├── .gitignore                            # Git ignore rules
├── package.json                          # Dependencies & scripts
├── tsconfig.json                         # TypeScript configuration
├── README.md                             # API documentation
├── TESTING_GUIDE.md                      # Step-by-step testing guide
└── Postman_Collection.json               # Postman collection for testing
```

## 🔧 Key Files Explanation

### 1. User Model (src/models/user.model.ts)
```typescript
- email: String (unique, lowercase, validated)
- password: String (hashed with bcrypt)
- role: String (enum: 'user' | 'admin', default: 'user')
- createdAt: Date (auto-generated)
- updatedAt: Date (auto-generated)
```

### 2. User Service (src/services/user.service.ts)
- `register()` - Password hashing, email uniqueness check, JWT generation
- `login()` - Password verification, JWT generation
- `generateToken()` - Creates JWT with 7-day expiry
- `formatUserResponse()` - Excludes sensitive data

### 3. DTOs with Zod Validation (src/dtos/user.dto.ts)
```typescript
RegisterUserSchema:
  - email: valid email format
  - password: minimum 6 characters

LoginUserSchema:
  - email: valid email format
  - password: required
```

### 4. Error Handling (src/errors/http-error.ts)
- Custom HttpError class with statusCode
- Global error middleware in index.ts
- Zod validation error handling
- MongoDB duplicate key error handling

## 🛠️ API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Server health check |
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |

## ⚡ Technologies Used

- **Express.js** - Web framework
- **TypeScript** - Type safety
- **MongoDB** - Database
- **Mongoose** - ODM
- **bcrypt** - Password hashing (10 salt rounds)
- **jsonwebtoken** - JWT authentication
- **Zod** - Schema validation
- **dotenv** - Environment variables
- **CORS** - Cross-origin resource sharing

## 🔑 Key Features Implemented

✅ User registration with email validation  
✅ Unique email constraint  
✅ Password hashing (bcrypt)  
✅ JWT token generation (7-day expiry)  
✅ User login with password verification  
✅ Role field (user/admin)  
✅ DTO validation with Zod  
✅ Clean architecture pattern  
✅ Global error handling  
✅ Mongoose schema with indexes  

## 📊 Response Format

### Success Response
```json
{
  "success": true,
  "message": "Message describing the action",
  "data": {
    "token": "jwt-token-here",
    "user": {
      "_id": "user-id",
      "email": "user@example.com",
      "role": "user",
      "createdAt": "2024-01-05T10:30:00.000Z",
      "updatedAt": "2024-01-05T10:30:00.000Z"
    }
  }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message"
}
```

### Validation Error Response
```json
{
  "success": false,
  "message": "Validation error",
  "errors": [
    {
      "path": "field-name",
      "message": "Validation error message"
    }
  ]
}
```

## 🚀 Quick Start Commands

```bash
# Install dependencies
npm install

# Compile TypeScript
npm run build

# Run development server
npm run dev

# Run production build
npm run start

# Watch mode
npm run watch
```

## 📝 Environment Variables

```dotenv
NODE_ENV=development
PORT=5050
MONGO_URI=mongodb://localhost:27017/influcollab_db
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
```

## 🔐 Password Security

- Passwords are hashed using bcrypt with **10 salt rounds**
- Original passwords are never stored in database
- Passwords are selected only when needed for comparison
- Passwords are never returned in API responses

## 🎫 JWT Token

- Generated on successful registration/login
- Expires in **7 days**
- Contains user ID as payload
- Signed with JWT_SECRET from environment

## ✅ Validation Rules

### Registration
- Email must be valid format
- Email must be unique (checked against database)
- Password minimum 6 characters

### Login
- Email must be valid format
- Password must match hashed password
- Returns error if email not found

## 📱 MongoDB Collections

### users collection
```javascript
{
  _id: ObjectId,
  email: "user@example.com",        // unique, lowercase
  password: "$2b$10$hashedpassword", // bcrypt hash
  role: "user",                     // "user" or "admin"
  createdAt: ISODate,
  updatedAt: ISODate
}
```

## 🧪 Testing Flow

1. Start MongoDB
2. Run development server (`npm run dev`)
3. Use Postman collection to test endpoints
4. Verify responses match expected outputs
5. Check MongoDB for created users & hashed passwords

## 📦 Dependencies

### Production
- express@4.18.2
- mongoose@7.6.0
- bcrypt@5.1.0
- jsonwebtoken@9.0.2
- zod@3.22.4
- dotenv@16.3.1
- cors@2.8.5

### Development
- typescript@5.2.2
- @types/express@4.17.20
- @types/node@20.8.0
- @types/bcrypt@5.0.1
- @types/jsonwebtoken@9.0.4
- @types/cors@2.8.17
- ts-node@10.9.1

---

**Status: ✅ Complete & Ready for Testing**
