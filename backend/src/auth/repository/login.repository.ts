import { Injectable } from '@nestjs/common';
import { FindUserByEmailRepository } from './find-user-by-email.repository';

@Injectable()
export class LoginRepository {
  constructor(
    private readonly findUserByEmailRepository: FindUserByEmailRepository,
  ) {}

  async execute(email: string) {
    return await this.findUserByEmailRepository.execute(email);
  }
}
