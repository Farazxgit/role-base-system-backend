/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from './dto/auth.dto';
import { Logindto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private prismaservice: PrismaService,
    private jwtservice: JwtService,
  ) {}

  // async Register(name : string, email : string, password : string, roleId : any)
  async Register(createuserdto: CreateUserDto) {
    const { name, email, password, roleid } = createuserdto;
    const existingEmail = await this.prismaservice.user.findUnique({
      where: { email },
    });

    if (existingEmail) throw new ConflictException('Email already exists');

    const hashedpassword = await bcrypt.hash(password, 10);

    const user = await this.prismaservice.user.create({
      data: {
        name,
        email,
        password: hashedpassword,
        roleid,
      },
      include: {
        role: true,
      },
    });

    // return response
    const { password: _, ...result } = user;
    return result;
  }

  async Login(logindto: Logindto) {
    const { email, password } = logindto;

    // validation

    const user = await this.prismaservice.user.findUnique({
      where: { email },
      include: { role: true },
    });

    if (!user) throw new UnauthorizedException('Invalid credentials');

    const isPassword = await bcrypt.compare(password, user.password);

    if (!isPassword) throw new UnauthorizedException('invalid credentials');

    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role.name,
    };
    const accesstoken = this.jwtservice.sign(payload);

    const { password: _, ...result } = user;
    return {
      message: 'Login successfull',
      accesstoken,
      user: result,
    };
  }
}
