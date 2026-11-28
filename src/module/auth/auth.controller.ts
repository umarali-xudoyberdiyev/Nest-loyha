import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/regiseter.dto.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly service: AuthService) { }

  @Post('login')
<<<<<<< HEAD
  login(@Body() data: LoginDto) {
=======
  async login(@Body() data: LoginDto) {
>>>>>>> dd737c724adc9d79a017ee50c78b9406ba287038
    return this.service.login(data)
  }

  @Post('register')
  register(@Body() data: RegisterDto) {
    return this.service.register(data)
  }
}
