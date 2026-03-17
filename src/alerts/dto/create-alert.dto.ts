import { IsNotEmpty, IsString, IsOptional, IsDate, IsEnum } from 'class-validator';
import { Type } from 'class-transformer';
import { AlertStatus, AlertsType } from '@/alerts/entities/alert.entity';

export class CreateAlertDto {

    @IsEnum(AlertsType)
    @IsNotEmpty()
    alert_type: AlertsType;

    @IsString()
    @IsNotEmpty()
    description: string;

    @IsEnum(AlertStatus)
    @IsNotEmpty()
    status: AlertStatus;

    @IsOptional()
    @IsDate()
    @Type(() => Date)
    created_at?: Date;

    @IsOptional()
    @IsString()
    user_record_key?: string;

    @IsOptional()
    @IsString()
    transaction_record_key?: string;
}
