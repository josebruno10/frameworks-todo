import { Injectable } from '@nestjs/common';
import { CreateUserRepository } from './create-user.repository';

interface RegisterData {
  name?: string;
  email: string;
  passwordHash: string;
}

@Injectable()
export class RegisterRepository {
  constructor(private readonly createUserRepository: CreateUserRepository) {}

  async execute(data: RegisterData) {
    return await this.createUserRepository.execute(data);
  }
}
