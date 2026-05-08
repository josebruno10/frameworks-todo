import { Logger, Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { PrismaService } from '../shared/database/prisma.database';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt-auth.guard';
import { JwtStrategy } from './jwt-strategy';
import * as Repositories from './repository';
import * as UseCases from './use-cases';

const useCases = Object.values(UseCases);
const repositories = Object.values(Repositories);

@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.register({
      secret: process.env.JWT_SECRET ?? 'dev-secret',
      signOptions: { expiresIn: '1d' },
    }),
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    PrismaService,
    Logger,
    JwtStrategy,
    JwtAuthGuard,
    ...useCases,
    ...repositories,
  ],
  exports: [AuthService, JwtAuthGuard],
})
export class AuthModule {}
