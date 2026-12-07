import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import bcrypt from "bcrypt";
import { DatabaseService } from '../../config/database/database.service.js';
import { JwtService } from '../../config/jwt/jwt.service.js';
import { JwtPayload } from '../../config/types/jwt.type.js';
import { UserRole } from '../../config/types/userRole.type.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/regiseter.dto.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: DatabaseService,
    private readonly jwt: JwtService
  ) { }

  async login(data: LoginDto) {

    const { email, password } = data

    const user = await this.prisma.user.findUnique({ where: { email } })
    if (!user) throw new NotFoundException("O'ldin royhatdan o'tish kerak chuchvara !")

    if (user.password) {
      const isValid = await bcrypt.compare(password, user.password)

      if (!isValid)
        throw new NotFoundException("O'ldin royhatdan o'tish kerak chuchvara !")

      const data: JwtPayload = {
        id: user.id,
        name: user.name,
        role: user.role as UserRole
      }

      const token = this.jwt.generateToken(data)
      console.log(token)

      return { user, token }
    } else {
      throw new NotFoundException('Google hali ulanmadi !?')
    }
  }

  async register(payload: RegisterDto) {

    const { email, name, age, password } = payload

    const user = await this.prisma.user.findUnique({ where: { email } })
    if (user) throw new ConflictException("Chuchvara")

    if (!password)
      throw new NotFoundException("parolni yubor !")

    let hash = await bcrypt.hash(password, 10)

    const newUser = await this.prisma.user.create({
      data: { name, age, email, password: hash }
    })

    const data: JwtPayload = {
      id: newUser.id,
      name: newUser.name,
      role: newUser.role as UserRole
    }

    const token = this.jwt.generateToken(data)

    return { success: true, message: "Yaratildi !?", user: newUser, token }
  }
}


