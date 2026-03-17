import {IsEmail, IsNotEmpty, IsString, MinLength} from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateUserDto {
    @Transform(({ value }) => value.trim())
    @IsString()
    @IsNotEmpty()
    firstname: string;

    @Transform(({ value }) => value.trim())
    @IsString()
    @IsNotEmpty()
    lastname: string;

    @Transform(({ value }) => value.trim())
    @IsString()
    @IsNotEmpty()
    username: string;

    @Transform(({ value }) => value.trim().toLowerCase())
    @IsEmail()
    @IsNotEmpty()
    useremail: string;

    @Transform(({ value }) => value.trim())
    @IsString()
    @MinLength(8)
    userpassword: string;

}