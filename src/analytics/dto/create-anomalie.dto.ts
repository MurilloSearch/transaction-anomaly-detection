import {IsString, IsNumber, IsDate, IsNotEmpty} from 'class-validator'
import {Type} from 'class-transformer';

export class CreateAnomalieDto{

    @IsString()
    @IsNotEmpty()
    transaction_record_key: string;

    @IsString()
    @IsNotEmpty()
    user_record_key: string;

    @IsDate()
    @IsNotEmpty()
    @Type(() => Date)
    created_at: Date;

    @IsNumber()
    @IsNotEmpty()
    amount_diff: number;

    @IsNumber()
    @IsNotEmpty()
    hour_diff: number;

    @IsNumber()
    @IsNotEmpty()
    tx_rate_user: number;
}
