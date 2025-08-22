import { User as PrismaUser, Prisma } from "@prisma/client";
import { CreateUserDto } from "../application/dto/create-user.dto";
import { UpdateUserDto } from "../application/dto/update-user.dto";

export interface IUserRepository {
  create(data: CreateUserDto): Promise<PrismaUser>;
  findById(
    id: number,
    include?: Prisma.UserInclude,
  ): Promise<PrismaUser | null>;
  findByEmail(
    email: string,
    include?: Prisma.UserInclude,
  ): Promise<PrismaUser | null>;
  findAll(options?: {
    skip?: number;
    take?: number;
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithRelationInput;
    include?: Prisma.UserInclude;
  }): Promise<PrismaUser[]>;
  findByCity(city: string): Promise<PrismaUser[]>;
  findByProfession(profession: string): Promise<PrismaUser[]>;
  findActiveUsers(): Promise<PrismaUser[]>;
  findVerifiedUsers(): Promise<PrismaUser[]>;
  update(id: number, data: UpdateUserDto): Promise<PrismaUser>;
  updateLastLogin(id: number): Promise<PrismaUser>;
  delete(id: number): Promise<PrismaUser>;
  softDelete(id: number): Promise<PrismaUser>;
  count(where?: Prisma.UserWhereInput): Promise<number>;
  exists(id: number): Promise<boolean>;
  emailExists(email: string, excludeId?: number): Promise<boolean>;
}

export const USER_REPOSITORY_TOKEN = Symbol("USER_REPOSITORY_TOKEN");

