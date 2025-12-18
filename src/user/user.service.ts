import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  async getUsers() {
    return this.prisma.user.findMany({
      include: { role: true },
    });
  }

  async getUserById(id: number) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: { role: true },
    });

    if (!user) {
      throw new NotFoundException("User doesn't exist");
    }

    return user;
  }
  async updateUser(id: number, data: { name?: string; email?: string }) {
    // Check if user exists

    const user = await this.prisma.user.findUnique({
      where: { id },
      include: { role: true },
    });
    if (!user) {
      throw new NotFoundException("User doesn't exist");
    }
    if (user.roleid == 1) {
      throw new ForbiddenException('Cannot update admin user');
    }

    // Update user
    return this.prisma.user.update({
      where: { id },
      data: data,
      include: { role: true },
    });
  }

  async deleteUser(id: number) {
    // Check if exists
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: { role: true },
    });

    if (!user) {
      throw new NotFoundException("User doesn't exist");
    }

    if (user.roleid == 1) {
      throw new ForbiddenException('Cannot delete admin user');
    }

    // Delete
    const deleted = await this.prisma.user.delete({
      where: { id },
    });

    return {
      message: 'Deleted successfully',
      user: deleted,
    };
  }
}
