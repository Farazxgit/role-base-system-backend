import { IsString, IsNumber } from 'class-validator';

export class UpdateTaskDto {
  @IsString()
  name?: string;
  @IsString()
  description?: string;
  @IsString()
  status?: string;
  @IsString()
  priority?: string;
  @IsNumber()
  userId?: number;
}
