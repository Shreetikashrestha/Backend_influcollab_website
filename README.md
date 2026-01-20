# Influcollab Backend

## Overview
This backend is designed for the Influcollab website, following a modular Node.js/TypeScript architecture with MongoDB integration.

## Structure
- **src/config/**: Environment and app configuration
- **src/controllers/**: Route logic (e.g., auth)
- **src/errors/**: Custom error classes
- **src/middlewares/**: Express middlewares (auth, error handling)
- **src/models/**: Mongoose models (e.g., User)
- **src/repositories/**: Data access abstraction
- **src/routes/**: Express route definitions
- **src/types/**: TypeScript types/interfaces
- **src/utils/**: Utility functions
- **app.ts**: Express app setup
- **server.ts**: App entry point and DB connection

## Getting Started
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file (already scaffolded) and set your MongoDB URI, port, and JWT secret.
3. Run the development server:
   ```bash
   npm run dev
   ```

## Extending
- Add new models, controllers, and routes as your frontend grows.
- Use the repository pattern for all data access.
- Keep business logic in controllers, not routes.

---

For more details, see the code comments and structure.
