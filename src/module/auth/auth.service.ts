import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
<<<<<<< HEAD
import bcrypt from 'bcrypt';
=======
import bcrypt from "bcrypt";
>>>>>>> dd737c724adc9d79a017ee50c78b9406ba287038
import { DatabaseService } from '../../config/database/database.service.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/regiseter.dto.js';

@Injectable()
export class AuthService {
  constructor(private readonly prisma: DatabaseService) { }

<<<<<<< HEAD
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
=======
  async login(data: LoginDto) {

    const { email, password } = data

    const user = await this.prisma.user.findUnique({ where: { email } })
    if (!user) throw new NotFoundException("O'ldin royhatdan o'tish kerak chuchvara !")

    if (user.password) {
      const isValid = await bcrypt.compare(password, user.password)

      if (!isValid)
        throw new NotFoundException("O'ldin royhatdan o'tish kerak chuchvara !")

      return user
    } else {
      throw new NotFoundException('Google hali ulanmadi !?')
    }

  }

>>>>>>> dd737c724adc9d79a017ee50c78b9406ba287038

  async register(payload: RegisterDto) {

    const { name, age, email, password } = payload;

    const user = await this.prisma.user.findUnique({ where: { email: email, } });
    if (user) throw new ConflictException("oldin ro'yhatdan o'tilgan");

    if (!password) throw new NotFoundException("parol kiritilmagan");

    let hesh = await bcrypt.hash(password, 10);

    if (!password)
      throw new NotFoundException("parolni yubor !")

    let hash = await bcrypt.hash(password, 10)

    await this.prisma.user.create({
<<<<<<< HEAD
      data: { name, age, email, password: hesh }
    });

    return { success: true, message: "ro'yhatdan o'tdingiz" }
=======
      data: { name, age, email, password: hash }
    })

    return { success: true, message: "Yaratildi !?" }
>>>>>>> dd737c724adc9d79a017ee50c78b9406ba287038
  }
}
