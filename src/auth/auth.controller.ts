import { Body, Controller, Post, Get, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto } from './dto/auth.dto';
import { Logindto } from './dto/login.dto';
import { JwtAuthGuard } from './jwt-auth/jwt-auth.guard';
import { GetUser } from './decorators/get-user.decorator';
import type { AuthUser } from './interfaces/auth.interface';

@Controller('auth')
export class AuthController {
  constructor(private readonly authservice: AuthService) {}

  @Post('register')
  // addUser(@Body() body : {name: string; email : string; password : string; roleid: any}){
  //     return this.authservice.Register(
  //         body.name,
  //         body.email,
  //         body.password,
  //         body.roleid
  //     )
  // }
  addUser(@Body() createuserdto: CreateUserDto) {
    createuserdto.email = createuserdto.email.toLowerCase();
    return this.authservice.Register(createuserdto);
  }

  @Post('login')
  login(@Body() logindto: Logindto) {
    return this.authservice.Login(logindto);
  }

  //   @Get('me')
  //   @UseGuards(JwtAuthGuard)
  //   getCurrentUser(@Req() req) {
  //     return { user: req.user };
  //   }
  @Get('me')
  @UseGuards(JwtAuthGuard)
  getCurrentUser(@GetUser() user: AuthUser) {
    return { user };
  }
}
