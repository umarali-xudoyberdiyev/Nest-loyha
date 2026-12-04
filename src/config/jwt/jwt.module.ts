import { Global, Module } from '@nestjs/common';
import { JwtModule as NestJwtModule } from '@nestjs/jwt';
import { JwtService } from './jwt.service.js';
@Global()
@Module({
  imports: [NestJwtModule.register({
    secret: "<AAMMUTI>",
    signOptions: { expiresIn: '10m' }
  })],
  providers: [JwtService],
  exports: [JwtService]
})
export class JwtModule { }
