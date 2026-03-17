import { Transform } from 'class-transformer';
import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class LoginDto {
@IsNotEmpty()
@IsEmail()
useremail: string;

@Transform(({value}) => value.trim())
@IsNotEmpty()
@IsString()
@MinLength(8)
userpassword:string;

}