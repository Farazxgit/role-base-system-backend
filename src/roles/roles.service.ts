import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class RolesService {
  constructor(private prisma: PrismaService) {}

  async getRoles() {
    const role = await this.prisma.role.findMany();

    if (role.length === 0) {
      throw new NotFoundException('No roles');
    }

    return role;
  }

  async getRolebyId(id: number) {
    const role = await this.prisma.role.findUnique({
      where: { id },
      include: {
        users: true,
      },
    });

    if (!role) {
      throw new NotFoundException("Role doesn't exist");
    }

    return role;
  }

  async createRole(data: { name: string; desc: string }) {
    return await this.prisma.role.create({
      data,
      include: {
        users: true,
      },
    });
  }

  async updateRolesDesc(id: number, data: { desc: string }) {
    const existingRole = await this.prisma.role.findUnique({
      where: { id },
    });

    if (!existingRole) {
      throw new NotFoundException("Role doesn't exist");
    }

    // Update role
    return await this.prisma.role.update({
      where: { id },
      data,
      include: { users: true },
    });
    // const role = await this.prisma.role.update({
    //   where: { id },
    //   data,
    //   include: {
    //     users: true,
    //   },
    // });
    // if (!role) {
    //   throw new NotFoundException("user with this ID doesn't exist");
    // }

    // return role;
  }

  async deleteRole(id: number) {
    const existingRole = await this.prisma.role.findUnique({
      where: { id },
      include: { users: true },
    });

    if (!existingRole) {
      throw new NotFoundException("Role doesn't exist");
    }

    // Check if role has users
    if (existingRole.users.length > 0) {
      throw new NotFoundException('Cannot delete role with active users');
    }

    // Delete role
    return await this.prisma.role.delete({
      where: { id },
    });
    // const role = await this.prisma.role.delete({
    //   where: { id },
    //   include: {
    //     users: true,
    //   },
    // });
    // if (!role) {
    //   throw new NotFoundException("user with this ID doesn't exist");
    // }

    // return role;
  }
}
