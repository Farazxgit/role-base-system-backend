import { Body, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TaskService {
  constructor(private prismaService: PrismaService) {}

  getTasks() {
    return this.prismaService.task.findMany({
      include: {
        user: true,
      },
    });
  }

  getTaskbyId(id: number) {
    return this.prismaService.task.findUnique({
      where: { id },
      include: {
        user: true,
      },
    });
  }

  createTask(createtaskdto: CreateTaskDto) {
    return this.prismaService.task.create({
      data: createtaskdto,
      include: {
        user: true,
      },
    });
  }

  async updateTask(id: number, updatetaskDto: UpdateTaskDto) {
    const task = await this.prismaService.task.findUnique({
      where: { id },
    });

    if (!task) {
      throw new NotFoundException("Task doesn't exist with this id");
    }
    return this.prismaService.task.update({
      where: { id },
      data: updatetaskDto,
      include: {
        user: true,
      },
    });
  }

  async deleteTask(id: number) {
    const task = await this.prismaService.task.findUnique({
      where: { id },
    });

    if (!task) {
      throw new NotFoundException('No task exist with this ID');
    }

    return this.prismaService.task.delete({
      where: { id },
    });
  }
}
