import { IsString, IsNotEmpty, IsEmail } from 'class-validator';

export class Logindto {
  @IsEmail()
  @IsNotEmpty()
  email: string;
  @IsString()
  @IsNotEmpty()
  password: string;
}
