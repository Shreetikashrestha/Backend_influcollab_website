import express, { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';

const router: Router = express.Router();
const authController = new AuthController();

/**
 * POST /auth/register
 * Register a new user
 */
router.post('/register', (req, res, next) => authController.register(req, res, next));

/**
 * POST /auth/login
 * Login user
 */
router.post('/login', (req, res, next) => authController.login(req, res, next));

export default router;
