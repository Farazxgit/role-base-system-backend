import {
  Body,
  Controller,
  Get,
  Param,
  Put,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { UserService } from './user.service';
import { UpdateUserDto } from 'src/auth/dto/updateuser.dto';
import { RolesGuard } from 'src/guards/roles/roles.guard';
import { Role } from 'src/guards/roles/roles.enum';
import { Roles } from 'src/guards/roles/roles.decorator';
@Controller('user')
@UseGuards(RolesGuard)
export class UserController {
  constructor(private UsersService: UserService) {}

  @Get()
  getUsers() {
    return this.UsersService.getUsers();
  }

  @Get(':id')
  @Roles(Role.admin, Role.manager)
  getUserbyId(@Param('id') id: string) {
    return this.UsersService.getUserById(Number(id));
  }

  @Put(':id')
  @Roles(Role.admin, Role.manager)
  updateUser(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.UsersService.updateUser(Number(id), updateUserDto);
  }

  @Delete(':id')
  @Roles(Role.admin, Role.manager)
  deleteUser(@Param('id') id: string) {
    return this.UsersService.deleteUser(Number(id));
  }
}
