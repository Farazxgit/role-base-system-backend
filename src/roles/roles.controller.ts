import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Put,
  Delete,
} from '@nestjs/common';
import { RolesService } from './roles.service';
import { Roles } from 'src/guards/roles/roles.decorator';
import { Role } from 'src/guards/roles/roles.enum';
@Controller('roles')
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  @Get()
  @Roles(Role.admin)
  getallRoles() {
    return this.rolesService.getRoles();
  }

  @Get(':id')
  @Roles(Role.admin)
  getRoleById(@Param('id') id: string) {
    return this.rolesService.getRolebyId(Number(id));
  }

  @Post()
  @Roles(Role.admin)
  createNewRole(@Body() body: { name: string; desc: string }) {
    return this.rolesService.createRole(body);
  }

  @Put(':id')
  @Roles(Role.admin)
  updateRole(@Param('id') id: string, @Body() body: { desc: string }) {
    return this.rolesService.updateRolesDesc(Number(id), body);
  }

  @Delete(':id')
  @Roles(Role.admin)
  deleteRole(@Param('id') id: string) {
    return this.rolesService.deleteRole(Number(id));
  }
}
