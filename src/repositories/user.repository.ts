import { UserModel, IUserDocument } from '../models/user.model';
import { IUser } from '../types/user.type';

export class UserRepository {
  async create(userData: { name: string; email: string; password: string }): Promise<IUserDocument> {
    const user = new UserModel(userData);
    return await user.save();
  }

  async findByEmail(email: string): Promise<IUserDocument | null> {
    const user = await UserModel.findOne({ email: email.toLowerCase() }).select('+password').exec();
    return user;
  }

  async findById(id: string): Promise<IUserDocument | null> {
    return await UserModel.findById(id);
  }

  async findByIdWithoutPassword(id: string): Promise<IUser | null> {
    return await UserModel.findById(id);
  }

  async emailExists(email: string): Promise<boolean> {
    const user = await UserModel.findOne({ email: email.toLowerCase() });
    return !!user;
  }
}
