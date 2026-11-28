import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import bcrypt from 'bcrypt';
import { DatabaseService } from '../../config/database/database.service.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/regiseter.dto.js';

@Injectable()
export class AuthService {
  constructor(private readonly prisma: DatabaseService) { }

  async login(payload: LoginDto) {

    const { email, password } = payload;

    const user = await this.prisma.user.findUnique({ where: { email: email, } });
    if (!user) throw new NotFoundException("oldin ro'yhatdan o'tilgan");

    if (user.password) {
      const isValid = await bcrypt.compare(password, user.password);

      if (!isValid) {
        throw new NotFoundException("oldin ro'yhatdan o'ting");

        return user
      } else {
        throw new NotFoundException("parol kiritilmagfan yoki GOOGLE hali ulanmagan");
      }
    }
  }

  async register(payload: RegisterDto) {

    const { name, age, email, password } = payload;

    const user = await this.prisma.user.findUnique({ where: { email: email, } });
    if (user) throw new ConflictException("oldin ro'yhatdan o'tilgan");

    if (!password) throw new NotFoundException("parol kiritilmagan");

    let hesh = await bcrypt.hash(password, 10);

    await this.prisma.user.create({
      data: { name, age, email, password: hesh }
    });

    return { success: true, message: "ro'yhatdan o'tdingiz" }
  }
}
