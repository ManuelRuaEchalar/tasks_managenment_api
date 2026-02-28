import { TaskPriority, TaskState } from '@prisma/client'
import { IsEnum, IsISO8601, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";

export class CreateTaskDto {
    @IsNotEmpty()
    @IsString()
    title: string;

    @IsOptional()
    description: string;

    @IsOptional()
    @IsEnum(TaskState)
    state: TaskState;

    @IsOptional()
    @IsEnum(TaskPriority)
    priority: TaskPriority;

    @IsNotEmpty()
    @IsISO8601()
    limitDate: string;

    @IsNotEmpty()
    @IsNumber()
    projectId: number;


}