import { IsNotEmpty, IsNumber, IsString, IsOptional, IsDate, IsEnum } from 'class-validator';
import { Type } from 'class-transformer';
import { TransactionStatus } from '@/transactions/entities/transaction.entity';
export class CreateTransactionDto {

    @IsString()
    @IsNotEmpty()
    transaction_record_key: string;

    @IsNumber()
    @IsNotEmpty()
    @Type(() => Number)
    amount: number;

    @IsString()
    @IsNotEmpty()
    currency: string;

    @IsString()
    @IsNotEmpty()
    beneficiary_name: string;

    @IsString()
    @IsNotEmpty()
    beneficiary_clabe: string;

    @IsString()
    @IsNotEmpty()    
    institution_code: string;
    
    @IsString()
    @IsNotEmpty()    
    transaction_type: string;

    @IsEnum(TransactionStatus)
    @IsNotEmpty()
    status: TransactionStatus;

    @IsString()
    @IsNotEmpty()
    numeric_ref: string;

    @IsString()
    @IsNotEmpty()
    method_name: string;

    @IsOptional()
    @IsDate()
    @Type(() => Date)
    created_at?: Date;

    @IsOptional()
    @IsDate()
    @Type(() => Date)
    updated_at?: Date;

    @IsString()
    @IsNotEmpty()
    user_record_key: string;
}
