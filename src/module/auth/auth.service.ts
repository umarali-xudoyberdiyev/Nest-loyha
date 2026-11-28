import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import bcrypt from "bcrypt";
import { DatabaseService } from '../../config/database/database.service.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/regiseter.dto.js';

@Injectable()
export class AuthService {
  constructor(private readonly prisma: DatabaseService) { }

  async login(data: LoginDto) {

    const { email, password } = data

    const user = await this.prisma.user.findUnique({ where: { email } })
    if (!user) throw new NotFoundException("Oldin royhatdan o'tish kerak")

    if (user.password) {
      const isValid = await bcrypt.compare(password, user.password)

      if (!isValid)
        throw new NotFoundException("Oldin royhatdan o'tish kerak")

      return user
    } else {
      throw new NotFoundException('Google hali ulanmadi')
    }

  }

  async register(payload: RegisterDto) {

    const { email, name, age, password } = payload

    const user = await this.prisma.user.findUnique({ where: { email } })
    if (user) throw new ConflictException("Bunday foydalanuvchi mavjud")

    if (!password)
      throw new NotFoundException("Parolni yubor")

    let hash = await bcrypt.hash(password, 10)

    await this.prisma.user.create({
      data: { name, age, email, password: hash }
    })

    return { success: true, message: "Yaratildi" }
  }
}
