import { z } from 'zod';

import { IUser } from '../types/user.type';

const CreateUserSchema = z.object({
    username: z.string().min(3),
    email: z.string().email(),
    password: z.string().min(6),
    role: z.string().optional(),
});

export const CreateUserDTO = CreateUserSchema;

export type CreateUserDTO = z.infer<typeof CreateUserDTO>;

export const UpdateUserDto = CreateUserDTO.partial(); // all optional fields
export type UpdateUserDto = z.infer<typeof UpdateUserDto>;

//can user UserSchema or make a new schema
export const LoginUserDTO = z.object({
    username: z.string().min(3),
    password: z.string().min(6),
});
export type LoginUserDTO = z.infer<typeof LoginUserDTO>;