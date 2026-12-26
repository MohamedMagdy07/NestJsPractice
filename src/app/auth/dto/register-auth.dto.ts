import {IsEmail, IsNotEmpty, IsString, MinLength} from "class-validator";

export class RegisterAuthDto {
    @IsNotEmpty()@IsEmail()email:string
    @IsNotEmpty()@IsString() userName :string
    @IsNotEmpty()@MinLength(10)password: string
}
