import { ConflictException, Injectable, Logger } from '@nestjs/common';
import { RegisterDto } from '../dto/register.dto';
import { FindUserByEmailRepository, RegisterRepository } from '../repository';

@Injectable()
export class RegisterUseCase {
  constructor(
    private readonly findUserByEmailRepository: FindUserByEmailRepository,
    private readonly registerRepository: RegisterRepository,
    private readonly logger: Logger,
  ) {}

  async execute(data: RegisterDto, passwordHash: string) {
    this.logger.log('Registering user...');

    const userAlreadyExists = await this.findUserByEmailRepository.execute(
      data.email,
    );

    if (userAlreadyExists) {
      throw new ConflictException('User already exists');
    }

    const user = await this.registerRepository.execute({
      email: data.email,
      name: data.name,
      passwordHash,
    });

    this.logger.log('User registered successfully');
    return user;
  }
}
