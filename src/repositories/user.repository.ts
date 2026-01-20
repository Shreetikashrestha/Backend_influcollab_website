import { User } from '../models/user.model';
import { IUser } from '../types/user.type';

export class UserRepository {
  async create(user: IUser) {
    return User.create(user);
  }

  async findByEmail(email: string) {
    return User.findOne({ email });
  }

  async findById(id: string) {
    return User.findById(id);
  }
}
