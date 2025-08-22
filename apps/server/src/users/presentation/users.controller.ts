import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
  ValidationPipe,
  UsePipes,
} from "@nestjs/common";
import {
  UsersService,
  UserSearchFilters,
  PaginationOptions,
} from "../application/users.service";
import { UserProgress } from "../../progress/domain/progress-tracker.interface";
import { CreateUserDto } from "../application/dto/create-user.dto";
import { UpdateUserDto } from "../application/dto/update-user.dto";
import { User as PrismaUser } from "@prisma/client";

@Controller("api/users")
@UsePipes(new ValidationPipe({ transform: true, whitelist: true }))
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createUserDto: CreateUserDto): Promise<PrismaUser> {
    return this.usersService.create(createUserDto);
  }

  @Get()
  async findAll(
    @Query("page") page?: string,
    @Query("limit") limit?: string,
    @Query("sortBy") sortBy?: "createdAt" | "firstName" | "lastName" | "email",
    @Query("sortOrder") sortOrder?: "asc" | "desc",
    @Query("city") city?: string,
    @Query("profession") profession?: string,
    @Query("isActive") isActive?: string,
    @Query("isVerified") isVerified?: string,
    @Query("ageMin") ageMin?: string,
    @Query("ageMax") ageMax?: string,
  ): Promise<{
    users: PrismaUser[];
    total: number;
    page: number;
    totalPages: number;
  }> {
    const filters: UserSearchFilters = {};
    const pagination: PaginationOptions = {};

    // Filtres
    if (city) filters.city = city;
    if (profession) filters.profession = profession;
    if (isActive !== undefined) filters.isActive = isActive === "true";
    if (isVerified !== undefined) filters.isVerified = isVerified === "true";
    if (ageMin) filters.ageMin = parseInt(ageMin);
    if (ageMax) filters.ageMax = parseInt(ageMax);

    // Pagination et tri
    if (page) pagination.page = parseInt(page);
    if (limit) pagination.limit = parseInt(limit);
    if (sortBy) pagination.sortBy = sortBy;
    if (sortOrder) pagination.sortOrder = sortOrder;

    return this.usersService.findAll(filters, pagination);
  }



  @Get("statistics")
  async getStatistics(): Promise<{
    total: number;
    active: number;
    verified: number;
    byCountry: Record<string, number>;
    byProfession: Record<string, number>;
  }> {
    return this.usersService.getStatistics();
  }

  @Get("search/city/:city")
  async findByCity(@Param("city") city: string): Promise<PrismaUser[]> {
    return this.usersService.findByCity(city);
  }

  @Get("search/profession/:profession")
  async findByProfession(
    @Param("profession") profession: string,
  ): Promise<PrismaUser[]> {
    return this.usersService.findByProfession(profession);
  }

  @Get(":id")
  async findById(@Param("id", ParseIntPipe) id: number): Promise<PrismaUser> {
    return this.usersService.findById(id);
  }

  @Get("email/:email")
  async findByEmail(@Param("email") email: string): Promise<PrismaUser> {
    return this.usersService.findByEmail(email);
  }

  @Put(":id")
  async update(
    @Param("id", ParseIntPipe) id: number,
    @Body() updateUserDto: UpdateUserDto,
  ): Promise<PrismaUser> {
    return this.usersService.update(id, updateUserDto);
  }

  @Put(":id/last-login")
  @HttpCode(HttpStatus.OK)
  async updateLastLogin(
    @Param("id", ParseIntPipe) id: number,
  ): Promise<PrismaUser> {
    return this.usersService.updateLastLogin(id);
  }

  @Delete(":id")
  @HttpCode(HttpStatus.OK)
  async delete(@Param("id", ParseIntPipe) id: number): Promise<PrismaUser> {
    return this.usersService.delete(id);
  }

  @Put(":id/soft-delete")
  @HttpCode(HttpStatus.OK)
  async softDelete(@Param("id", ParseIntPipe) id: number): Promise<PrismaUser> {
    return this.usersService.softDelete(id);
  }

  @Get(":id/progress")
  async getUserProgress(
    @Param("id", ParseIntPipe) id: number,
  ): Promise<UserProgress> {
    return this.usersService.getUserProgress(id);
  }

  /**
   * 🎯 ENDPOINTS POUR METTRE À JOUR LE PROFIL PAR SECTIONS
   */
  
  @Put(':id/profile/personal')
  async updatePersonalInfo(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: { dateOfBirth?: string }
  ): Promise<PrismaUser> {
    return this.usersService.update(id, data);
  }

  @Put(':id/profile/contact')
  async updateContactInfo(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: { phone?: string }
  ): Promise<PrismaUser> {
    return this.usersService.update(id, data);
  }

  @Put(':id/profile/address')
  async updateAddressInfo(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: { address?: string; city?: string; postalCode?: string; country?: string }
  ): Promise<PrismaUser> {
    return this.usersService.update(id, data);
  }

  @Put(':id/profile/professional')
  async updateProfessionalInfo(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: { profession?: string; company?: string }
  ): Promise<PrismaUser> {
    return this.usersService.update(id, data);
  }

  @Put(':id/profile/bio')
  async updateBio(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: { bio?: string }
  ): Promise<PrismaUser> {
    return this.usersService.update(id, data);
  }

  @Put(':id/profile/avatar')
  async updateAvatar(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: { avatar?: string }
  ): Promise<PrismaUser> {
    return this.usersService.update(id, data);
  }

  @Put(':id/profile/links')
  async updateLinks(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: { website?: string }
  ): Promise<PrismaUser> {
    return this.usersService.update(id, data);
  }

  @Put(':id/settings/language')
  async updateLanguage(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: { language?: string }
  ): Promise<PrismaUser> {
    return this.usersService.update(id, data);
  }

  @Put(':id/settings/timezone')
  async updateTimezone(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: { timezone?: string }
  ): Promise<PrismaUser> {
    return this.usersService.update(id, data);
  }

  @Put(':id/settings/notifications')
  async updateNotifications(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: { newsletter?: boolean }
  ): Promise<PrismaUser> {
    return this.usersService.update(id, data);
  }
}

