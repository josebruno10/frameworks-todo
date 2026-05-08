import { Injectable, UnauthorizedException, Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { FindUserByEmailRepository } from '../repository';
import { LoginDto } from '../dto/login.dto';
import * as bcrypt from 'bcryptjs';

//foijiforjwueirj
@Injectable()
export class LoginUseCase {
  constructor(
    private readonly findUserByEmailRepository: FindUserByEmailRepository,
    private readonly jwtService: JwtService,
  ) {}

  private readonly logger = new Logger(LoginUseCase.name);

  async execute(data: LoginDto) {
    this.logger.log('Login User...');
    const user = await this.findUserByEmailRepository.findByEmail(data.email);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const isValid = await bcrypt.compare(data.password, user.passwordHash);
    if (!isValid) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const payload = { sub: user.id, email: user.email };
    const accessToken = this.jwtService.sign(payload);
    this.logger.log('User logged in successfully');
    return {
      accessToken,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
    };
  }
}
