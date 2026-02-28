import { IsEmail, IsNotEmpty, IsString } from "class-validator";
export class AuthDtoSign {

    @IsEmail()
    @IsNotEmpty()

    email: string;

    @IsNotEmpty()
    @IsString()
    password: string;

}