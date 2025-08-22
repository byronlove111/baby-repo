import {
  Injectable,
  ConflictException,
  NotFoundException,
  BadRequestException,
  Inject,
  OnModuleInit,
} from "@nestjs/common";
import { IUserRepository, USER_REPOSITORY_TOKEN } from "../domain/user.repository.interface";
import { IProgressTracker, UserProgress, PROGRESS_TRACKER_TOKEN } from "../../progress/domain/progress-tracker.interface";
import { getRegisteredProgressItems } from "../../progress/domain/track-progress.decorator";
import { CreateUserDto } from "./dto/create-user.dto";
import { UpdateUserDto } from "./dto/update-user.dto";
import { User as PrismaUser } from "@prisma/client";
// 🎯 Import de l'entité User pour déclencher les decorators
import "../domain/user.entity";

export interface UserSearchFilters {
  city?: string;
  profession?: string;
  isActive?: boolean;
  isVerified?: boolean;
  ageMin?: number;
  ageMax?: number;
}

export interface PaginationOptions {
  page?: number;
  limit?: number;
  sortBy?: "createdAt" | "firstName" | "lastName" | "email";
  sortOrder?: "asc" | "desc";
}

@Injectable()
export class UsersService implements OnModuleInit {
  constructor(
    @Inject(USER_REPOSITORY_TOKEN)
    private readonly userRepository: IUserRepository,
    @Inject(PROGRESS_TRACKER_TOKEN)
    private readonly progressTracker: IProgressTracker
  ) {}

  /**
   * 🎯 MAGIE AU BOOT ! 
   * Récupère tous les items auto-enregistrés par les decorators
   * et les injecte dans le tracker de progress
   */
  onModuleInit() {
    const registeredItems = getRegisteredProgressItems();
    console.log(`🚀 Initializing progress tracker with ${registeredItems.length} auto-registered items:`);
    
    registeredItems.forEach(item => {
      this.progressTracker.registerItem(item);
    });
  }

  async create(createUserDto: CreateUserDto): Promise<PrismaUser> {
    // Vérifier si l'email existe déjà
    const emailExists = await this.userRepository.emailExists(
      createUserDto.email,
    );
    if (emailExists) {
      throw new ConflictException("Un utilisateur avec cet email existe déjà");
    }

    // Validation de l'âge si date de naissance fournie
    if (createUserDto.dateOfBirth) {
      const birthDate = new Date(createUserDto.dateOfBirth);
      const age = this.calculateAge(birthDate);
      if (age < 13) {
        throw new BadRequestException(
          "L'utilisateur doit avoir au moins 13 ans",
        );
      }
    }

    return this.userRepository.create(createUserDto);
  }

  async findAll(
    filters?: UserSearchFilters,
    pagination?: PaginationOptions,
  ): Promise<{
    users: PrismaUser[];
    total: number;
    page: number;
    totalPages: number;
  }> {
    const page = pagination?.page || 1;
    const limit = pagination?.limit || 10;
    const skip = (page - 1) * limit;

    // Construction des filtres Prisma
    const where: any = {};

    if (filters?.city) {
      where.city = { contains: filters.city };
    }

    if (filters?.profession) {
      where.profession = { contains: filters.profession };
    }

    if (filters?.isActive !== undefined) {
      where.isActive = filters.isActive;
    }

    if (filters?.isVerified !== undefined) {
      where.isVerified = filters.isVerified;
    }

    // Tri
    const orderBy: any = {};
    if (pagination?.sortBy) {
      orderBy[pagination.sortBy] = pagination.sortOrder || "asc";
    } else {
      orderBy.createdAt = "desc";
    }

    const [users, total] = await Promise.all([
      this.userRepository.findAll({
        where,
        skip,
        take: limit,
        orderBy,
        include: { posts: true },
      }),
      this.userRepository.count(where),
    ]);

    // Filtrage par âge côté application (car complexe à faire en SQL)
    let filteredUsers = users;
    if (filters?.ageMin !== undefined || filters?.ageMax !== undefined) {
      filteredUsers = users.filter((user) => {
        if (!user.dateOfBirth) return false;
        const age = this.calculateAge(user.dateOfBirth);
        const matchesMin =
          filters.ageMin === undefined || age >= filters.ageMin;
        const matchesMax =
          filters.ageMax === undefined || age <= filters.ageMax;
        return matchesMin && matchesMax;
      });
    }

    return {
      users: filteredUsers,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    };
  }



  async findById(id: number): Promise<PrismaUser> {
    const user = await this.userRepository.findById(id, { posts: true });
    if (!user) {
      throw new NotFoundException(`Utilisateur avec l'ID ${id} non trouvé`);
    }
    return user;
  }

  async findByEmail(email: string): Promise<PrismaUser> {
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      throw new NotFoundException(
        `Utilisateur avec l'email ${email} non trouvé`,
      );
    }
    return user;
  }

  async update(id: number, updateUserDto: UpdateUserDto): Promise<PrismaUser> {
    const existingUser = await this.userRepository.findById(id);
    if (!existingUser) {
      throw new NotFoundException(`Utilisateur avec l'ID ${id} non trouvé`);
    }

    // Vérifier l'unicité de l'email si modifié
    if (updateUserDto.email && updateUserDto.email !== existingUser.email) {
      const emailExists = await this.userRepository.emailExists(
        updateUserDto.email,
        id,
      );
      if (emailExists) {
        throw new ConflictException(
          "Un utilisateur avec cet email existe déjà",
        );
      }
    }

    return this.userRepository.update(id, updateUserDto);
  }

  async delete(id: number): Promise<PrismaUser> {
    const existingUser = await this.userRepository.findById(id);
    if (!existingUser) {
      throw new NotFoundException(`Utilisateur avec l'ID ${id} non trouvé`);
    }

    return this.userRepository.delete(id);
  }

  async softDelete(id: number): Promise<PrismaUser> {
    const existingUser = await this.userRepository.findById(id);
    if (!existingUser) {
      throw new NotFoundException(`Utilisateur avec l'ID ${id} non trouvé`);
    }

    return this.userRepository.softDelete(id);
  }

  async findByCity(city: string): Promise<PrismaUser[]> {
    return this.userRepository.findByCity(city);
  }

  async findByProfession(profession: string): Promise<PrismaUser[]> {
    return this.userRepository.findByProfession(profession);
  }

  async getStatistics(): Promise<{
    total: number;
    active: number;
    verified: number;
    byCountry: Record<string, number>;
    byProfession: Record<string, number>;
  }> {
    const [total, activeUsers, verifiedUsers, allUsers] = await Promise.all([
      this.userRepository.count(),
      this.userRepository.findActiveUsers(),
      this.userRepository.findVerifiedUsers(),
      this.userRepository.findAll(),
    ]);

    const byCountry: Record<string, number> = {};
    const byProfession: Record<string, number> = {};

    allUsers.forEach((user) => {
      if (user.country) {
        byCountry[user.country] = (byCountry[user.country] || 0) + 1;
      }
      if (user.profession) {
        byProfession[user.profession] =
          (byProfession[user.profession] || 0) + 1;
      }
    });

    return {
      total,
      active: activeUsers.length,
      verified: verifiedUsers.length,
      byCountry,
      byProfession,
    };
  }

  async updateLastLogin(id: number): Promise<PrismaUser> {
    return this.userRepository.updateLastLogin(id);
  }

  /**
   * 🎯 CALCUL AUTOMATIQUE DU PROGRESS !
   * Utilise le système de decorators auto-enregistrés
   * pour calculer le pourcentage de completion du profil
   */
  async getUserProgress(userId: number): Promise<UserProgress> {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new NotFoundException(`Utilisateur avec l'ID ${userId} non trouvé`);
    }

    return this.progressTracker.calculateProgress(user);
  }

  private calculateAge(birthDate: Date): number {
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    return age;
  }
}

