import { IsEmail, IsString } from "class-validator"

export class LoginDto {
<<<<<<< HEAD
=======

>>>>>>> dd737c724adc9d79a017ee50c78b9406ba287038
  @IsString()
  @IsEmail()
  email: string

  @IsString()
  password: string
}
