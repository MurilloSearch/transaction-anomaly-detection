import { IsNumber, IsString, IsNotEmpty } from "class-validator";
import { Type } from 'class-transformer';

export class CreateStatDto {

    @IsString()
    @IsNotEmpty()
    user_record_key: string;
    
    @IsNumber()
    @IsNotEmpty()
    @Type(() => Number)
    avg_amount: number;

    @IsNumber()
    @IsNotEmpty()
    @Type(() => Number)
    std_amount: number;

    @IsNumber()
    @IsNotEmpty()
    @Type(() => Number)
    n_tx: number;

    @IsNumber()
    @IsNotEmpty()
    @Type(() => Number)
    avg_hour: number;

    @IsNumber()
    @IsNotEmpty()
    @Type(() => Number)
    std_hour: number;
}
