import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "../../config/jwt/jwt.service.js";

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly jwt: JwtService) { }

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest()
    const [type, token] = request?.headers?.authorization?.split(' ') ?? []
    if (!token || type !== 'Bearer')
      throw new UnauthorizedException('Royhatdan otish kk !')

    const user = this.jwt.verifyToken(token)
    request.user = user
    return true
  }
}
