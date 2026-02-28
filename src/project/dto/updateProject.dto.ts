import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";

export class UpdateProjectDto {
    @IsOptional()
    id: number;

    @IsOptional()
    name: string;

    @IsOptional()
    description: string;

    @IsOptional()
    state: boolean;
}