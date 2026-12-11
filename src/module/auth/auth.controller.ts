import { Body, Controller, Post } from '@nestjs/common';
import { ApiOperation } from '@nestjs/swagger';
import { AuthService } from './auth.service.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/regiseter.dto.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly service: AuthService) { }

  @ApiOperation({ summary: "ALL" })
  @Post('login')
  async login(@Body() data: LoginDto) {
    return this.service.login(data)
  }

  @ApiOperation({ summary: "ALL" })
  @Post('register')
  async register(@Body() payload: RegisterDto) {
    return this.service.register(payload)
  }
}
