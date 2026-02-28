import { TaskPriority, TaskState } from "@prisma/client";
import { IS_ISO8601, IsEnum, IsISO8601, IsNumber, IsOptional, IsString } from "class-validator";

export class UpdateTaskDto {
    @IsOptional()
    @IsString()
    title: string;

    @IsOptional()
    @IsString()
    description: string;

    @IsOptional()
    @IsEnum(TaskState)
    state: TaskState;

    @IsOptional()
    @IsEnum(TaskPriority)
    priority: TaskPriority;

    @IsOptional()
    @IsISO8601()
    limitDate: string;

    @IsOptional()
    @IsNumber()
    projectId: number;
}