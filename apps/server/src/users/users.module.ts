import { Module } from "@nestjs/common";
import { UsersController } from "./presentation/users.controller";
import { UsersService } from "./application/users.service";
import { UserRepository } from "./infrastructure/user.repository";
import { USER_REPOSITORY_TOKEN } from "./domain/user.repository.interface";
import { PrismaModule } from "../prisma/prisma.module";
import { ProgressModule } from "../progress/progress.module";

@Module({
  imports: [PrismaModule, ProgressModule],
  controllers: [UsersController],
  providers: [
    UsersService,
    {
      provide: USER_REPOSITORY_TOKEN,
      useClass: UserRepository,
    },
  ],
  exports: [UsersService, USER_REPOSITORY_TOKEN],
})
export class UsersModule {}
