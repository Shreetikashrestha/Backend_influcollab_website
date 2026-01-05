import { Request, Response, NextFunction } from 'express';
import { UserService } from '../services/user.service';
import { RegisterUserSchema, LoginUserSchema } from '../dtos/user.dto';
import { HttpError } from '../errors/http-error';

export class AuthController {
  private userService: UserService;

  constructor() {
    this.userService = new UserService();
  }

  /**
   * Register a new user
   * POST /auth/register
   */
  async register(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      // Validate request body with Zod
      const validatedData = RegisterUserSchema.parse(req.body);

      // Call service to register user
      const response = await this.userService.register(validatedData);

      res.status(201).json({
        success: true,
        message: 'User registered successfully',
        data: response,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Login user
   * POST /auth/login
   */
  async login(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      // Validate request body with Zod
      const validatedData = LoginUserSchema.parse(req.body);

      // Call service to login user
      const response = await this.userService.login(validatedData);

      res.status(200).json({
        success: true,
        message: 'Login successful',
        data: response,
      });
    } catch (error) {
      next(error);
    }
  }
}
