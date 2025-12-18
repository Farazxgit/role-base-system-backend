import {
  Controller,
  Get,
  Param,
  Post,
  Put,
  Delete,
  Body,
  UseGuards,
} from '@nestjs/common';
import { TaskService } from './task.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { RolesGuard } from 'src/guards/roles/roles.guard';
import { Roles } from 'src/guards/roles/roles.decorator';
import { Role } from 'src/guards/roles/roles.enum';

@Controller('task')
@UseGuards(RolesGuard)
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  @Get()
  @Roles(Role.admin, Role.manager)
  getTasks() {
    return this.taskService.getTasks();
  }

  @Get(':id')
  getTaskbyId(@Param('id') id: string) {
    return this.taskService.getTaskbyId(Number(id));
  }

  @Post()
  @Roles(Role.admin, Role.manager)
  createTask(@Body() createtaskdto: CreateTaskDto) {
    return this.taskService.createTask(createtaskdto);
  }

  @Put(':id')
  @Roles(Role.admin, Role.manager)
  updatetask(@Param('id') id: string, @Body() updatetaskdto: UpdateTaskDto) {
    return this.taskService.updateTask(Number(id), updatetaskdto);
  }

  @Delete(':id')
  @Roles(Role.admin, Role.manager)
  deleteTask(@Param('id') id: string) {
    return this.taskService.deleteTask(Number(id));
  }
}
