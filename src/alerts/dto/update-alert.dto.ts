import { OmitType, PartialType } from '@nestjs/mapped-types';
import { CreateAlertDto } from './create-alert.dto';

export class UpdateAlertDto extends PartialType(OmitType(CreateAlertDto, ['user_record_key','transaction_record_key','alert_type'] as const)) {}
