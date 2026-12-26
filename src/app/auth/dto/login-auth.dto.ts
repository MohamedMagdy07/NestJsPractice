import {IsEmail, IsString, MinLength} from "class-validator";

export class LoginAuthDto {
    @IsEmail()email:string
    @MinLength(10)password: string
}
