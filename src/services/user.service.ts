import bcrypt from 'bcrypt';
import jwt, { SignOptions } from 'jsonwebtoken';
import { UserRepository } from '../repositories/user.repository';
import { RegisterUserDTO, LoginUserDTO } from '../dtos/user.dto';
import { HttpError } from '../errors/http-error';
import { config } from '../config';
import { IAuthResponse, IUserResponse } from '../types/user.type';

export class UserService {
  private userRepository: UserRepository;

  constructor() {
    this.userRepository = new UserRepository();
  }

  /**
   * Register a new user
   * @param data - Registration data (email, password)
   * @returns Authentication response with token and user info
   */
  async register(data: RegisterUserDTO): Promise<IAuthResponse> {
    // Check if email already exists
    const emailExists = await this.userRepository.emailExists(data.email);
    if (emailExists) {
      throw new HttpError('Email already registered', 400);
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(data.password, 10);

    // Create user
    const user = await this.userRepository.create({
      name: data.name,
      email: data.email,
      password: hashedPassword,
    });

    // Generate JWT token
    const token = this.generateToken(user._id.toString());

    // Return response without password
    return {
      token,
      user: this.formatUserResponse(user),
    };
  }

  /**
   * Login user
   * @param data - Login data (email, password)
   * @returns Authentication response with token and user info
   */
  async login(data: LoginUserDTO): Promise<IAuthResponse> {
    // Find user by email
    const user = await this.userRepository.findByEmail(data.email);
    if (!user) {
      throw new HttpError('Invalid email or password', 401);
    }

    // Compare passwords
    const isPasswordValid = await bcrypt.compare(data.password, user.password);
    if (!isPasswordValid) {
      throw new HttpError('Invalid email or password', 401);
    }

    // Generate JWT token
    const token = this.generateToken(user._id.toString());

    // Return response without password
    return {
      token,
      user: this.formatUserResponse(user),
    };
  }

  /**
   * Generate JWT token
   * @param userId - User ID
   * @returns JWT token
   */
  private generateToken(userId: string): string {
    const signOptions: SignOptions = {
      expiresIn: config.jwtExpire,
    };
    return jwt.sign({ userId }, config.jwtSecret as string, signOptions);
  }

  /**
   * Format user response (exclude sensitive data)
   * @param user - User document
   * @returns Formatted user response
   */
  private formatUserResponse(user: any): IUserResponse {
    return {
      _id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}
