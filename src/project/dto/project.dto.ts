import { IsBoolean, IsNotEmpty, IsString } from "class-validator";


export class ProjectDto {
    @IsNotEmpty()
    @IsString()

    name: string;

    @IsNotEmpty()
    @IsString()
    description: string;

    @IsNotEmpty()
    @IsBoolean()
    state: boolean;

}