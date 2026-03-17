import { OmitType, PartialType } from '@nestjs/mapped-types';
import { CreateClientDto } from './create-client.dto';

export class UpdateClientDto extends PartialType(OmitType(CreateClientDto, ['user_record_key'] as const),) {}
