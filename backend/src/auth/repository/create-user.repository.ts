import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../shared/database/prisma.database';

interface CreateUserData {
  name?: string;
  email: string;
  passwordHash: string;
}

@Injectable()
export class CreateUserRepository {
  constructor(private readonly prisma: PrismaService) {}

  async execute(data: CreateUserData) {
    return await this.prisma.user.create({
      data,
    });
  }
}
