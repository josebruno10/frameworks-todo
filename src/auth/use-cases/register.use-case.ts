import { Injectable, BadRequestException, Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { CreateUserRepository, FindUserByEmailRepository } from '../repository';
import { RegisterDto } from '../dto/register.dto';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class RegisterUseCase {
  constructor(
    private readonly findUserByEmailRepository: FindUserByEmailRepository,
    private readonly createUserRepository: CreateUserRepository,
    private readonly jwtService: JwtService,
  ) {}

  private readonly logger = new Logger(RegisterUseCase.name);

  async execute(data: RegisterDto) {
    this.logger.log('Register User...');
    const existingUser = await this.findUserByEmailRepository.findByEmail(
      data.email,
    );
    if (existingUser) {
      throw new BadRequestException('This email is already being used');
    }
    const passwordHash = await bcrypt.hash(data.password, 10);

    const user = await this.createUserRepository.create({
      name: data.name,
      email: data.email,
      passwordHash,
    });

    const payload = { sub: user.id, email: user.email };
    const acessToken = this.jwtService.sign(payload);
    this.logger.log('User registered successfully');
    return { acessToken, user };
  }
}
