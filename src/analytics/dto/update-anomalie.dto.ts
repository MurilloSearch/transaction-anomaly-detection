import {OmitType, PartialType} from '@nestjs/mapped-types';
import {CreateAnomalieDto} from './create-anomalie.dto';

export class UpdateAnomalieDto extends PartialType(OmitType(CreateAnomalieDto,['transaction_record_key','user_record_key','created_at'] as const),) {}