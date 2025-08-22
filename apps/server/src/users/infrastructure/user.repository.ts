import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateUserDto } from '../application/dto/create-user.dto';
import { UpdateUserDto } from '../application/dto/update-user.dto';
import { IUserRepository } from '../domain/user.repository.interface';
import { Prisma, User as PrismaUser } from '@prisma/client';

@Injectable()
export class UserRepository implements IUserRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateUserDto): Promise<PrismaUser> {
    const userData: Prisma.UserCreateInput = {
      ...data,
      dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth) : undefined,
    };

    return this.prisma.user.create({
      data: userData,
    });
  }

  async findAll(options?: {
    skip?: number;
    take?: number;
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithRelationInput;
    include?: Prisma.UserInclude;
  }): Promise<PrismaUser[]> {
    return this.prisma.user.findMany({
      skip: options?.skip,
      take: options?.take,
      where: options?.where,
      orderBy: options?.orderBy,
      include: options?.include,
    });
  }

  async findById(id: number, include?: Prisma.UserInclude): Promise<PrismaUser | null> {
    return this.prisma.user.findUnique({
      where: { id },
      include,
    });
  }

  async findByEmail(email: string, include?: Prisma.UserInclude): Promise<PrismaUser | null> {
    return this.prisma.user.findUnique({
      where: { email },
      include,
    });
  }

  async update(id: number, data: UpdateUserDto): Promise<PrismaUser> {
    const updateData: Prisma.UserUpdateInput = {
      ...data,
      dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth) : undefined,
      lastLoginAt: data.lastLoginAt ? new Date(data.lastLoginAt) : undefined,
    };

    return this.prisma.user.update({
      where: { id },
      data: updateData,
    });
  }

  async delete(id: number): Promise<PrismaUser> {
    return this.prisma.user.delete({
      where: { id },
    });
  }

  async softDelete(id: number): Promise<PrismaUser> {
    return this.prisma.user.update({
      where: { id },
      data: { isActive: false },
    });
  }

  async count(where?: Prisma.UserWhereInput): Promise<number> {
    return this.prisma.user.count({ where });
  }

  async exists(id: number): Promise<boolean> {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: { id: true },
    });
    return !!user;
  }

  async emailExists(email: string, excludeId?: number): Promise<boolean> {
    const where: Prisma.UserWhereInput = { email };
    if (excludeId) {
      where.id = { not: excludeId };
    }

    const user = await this.prisma.user.findFirst({
      where,
      select: { id: true },
    });
    return !!user;
  }

  async findByCity(city: string): Promise<PrismaUser[]> {
    return this.prisma.user.findMany({
      where: {
        city: {
          contains: city,
        },
      },
    });
  }

  async findByProfession(profession: string): Promise<PrismaUser[]> {
    return this.prisma.user.findMany({
      where: {
        profession: {
          contains: profession,
        },
      },
    });
  }

  async findActiveUsers(): Promise<PrismaUser[]> {
    return this.prisma.user.findMany({
      where: { isActive: true },
    });
  }

  async findVerifiedUsers(): Promise<PrismaUser[]> {
    return this.prisma.user.findMany({
      where: { isVerified: true },
    });
  }

  async updateLastLogin(id: number): Promise<PrismaUser> {
    return this.prisma.user.update({
      where: { id },
      data: { lastLoginAt: new Date() },
    });
  }
}