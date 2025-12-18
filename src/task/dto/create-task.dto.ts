import { IsString, IsInt, IsOptional, IsEnum } from 'class-validator';
import { Priority } from '../enum/priority.enum';
import { Status } from '../enum/status.enum';
export class CreateTaskDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsEnum(Status)
  status?: string;

  @IsOptional()
  @IsEnum(Priority)
  priority?: string;

  @IsInt()
  userId: number;
}
