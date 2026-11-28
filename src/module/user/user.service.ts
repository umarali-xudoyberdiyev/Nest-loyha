import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import bcrypt from 'bcrypt';
import { DatabaseService } from '../../config/database/database.service.js';
import { CreateUserDto } from './dto/create_user.dto.js';
import { UpdateUserDto } from './dto/update_user.dto.js';

@Injectable()
export class UserService {
  constructor(private readonly prisma: DatabaseService) { }

  private readonly select = {
    id: true,
    name: true,
    email: true,
    age: true,
    role: true,
  };

  getAllUsers() {
    return this.prisma.user.findMany({
      select: this.select,
      orderBy: { id: 'asc' },
    });
  }

  async getOne(id: number) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: this.select,
    });
    if (!user) throw new NotFoundException('Foydalanuvchi topilmadi');
    return user;
  }

  async getWithHistory(id: number) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: { ...this.select, gameHistory: { include: { game: true } } },
    });
    if (!user) throw new NotFoundException('Foydalanuvchi topilmadi');
    return user;
  }

  async create(dto: CreateUserDto) {
    const exists = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });
    if (exists) throw new ConflictException('Bu email band');

    const hash = await bcrypt.hash(dto.password, 10);

    return this.prisma.user.create({
      data: { ...dto, password: hash },
      select: this.select,
    });
  }

  async update(id: number, dto: UpdateUserDto) {
    await this.getOne(id);

    if (dto.email) {
      const exists = await this.prisma.user.findUnique({
        where: { email: dto.email },
      });
      if (exists && exists.id !== id) {
        throw new ConflictException('Bu email band');
      }
    }

    const data = { ...dto };
    if (dto.password) {
      data.password = await bcrypt.hash(dto.password, 10);
    }

    return this.prisma.user.update({
      where: { id },
      data,
      select: this.select,
    });
  }

  async remove(id: number) {
    await this.getOne(id);
    await this.prisma.user.delete({ where: { id } });
    return { success: true, message: "O'chirildi" };
  }
}
