import { Module } from '@nestjs/common';
import { DatabaseModule } from '../../config/database/database.module.js';
import { UserController } from './user.controller.js';
import { UserService } from './user.service.js';

@Module({
  imports: [DatabaseModule],
  controllers: [UserController],
  providers: [UserService],
})
export class UserModule { }
