import { Injectable, Logger } from '@nestjs/common';
import { LoginRepository } from '../repository';

@Injectable()
export class LoginUseCase {
  constructor(
    private readonly loginRepository: LoginRepository,
    private readonly logger: Logger,
  ) {}

  async execute(email: string) {
    this.logger.log('Authenticating user...');
    return await this.loginRepository.execute(email);
  }
}
