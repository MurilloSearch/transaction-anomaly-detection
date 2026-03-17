import { OmitType, PartialType } from '@nestjs/mapped-types';
import { CreateStatDto } from './create-stat.dto';

export class UpdateStatDto extends PartialType(OmitType(CreateStatDto, ['user_record_key'] as const),) {}
