import {IsString, IsNotEmpty, IsBoolean, IsDate, IsOptional} from 'class-validator'
import { Type } from 'class-transformer';
export class CreateClientDto {

    @IsString()
    @IsNotEmpty()
    user_record_key: string;

    @IsString()
    @IsNotEmpty()
    username: string;

    @IsString()
    @IsNotEmpty()
    alias: string;

    @IsString()
    @IsNotEmpty()
    bank: string;

    @IsString()
    @IsNotEmpty()
    clabe: string;

    @IsOptional()
    @IsBoolean()
    @Type(() => Boolean)
    is_active?: boolean;

    @IsOptional()
    @IsDate()
    @Type(() => Date)
    created_at?: Date;
}
