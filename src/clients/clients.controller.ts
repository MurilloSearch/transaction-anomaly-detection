import { Controller, Get, Post, Body, Patch, Param, UseGuards, Query } from '@nestjs/common';
import { ClientsService } from './clients.service';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import { AuthGuard } from '@/auth/guard/auth.guard';
@UseGuards(AuthGuard)
@Controller('clients')
export class ClientsController {
  constructor(private readonly clientsService: ClientsService) {}

  @Post()
  create(@Body() body: CreateClientDto | CreateClientDto[]) {
    return this.clientsService.create(body);
  }

  @Get()
  findAll(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ) {
    return this.clientsService.findAll({ page, limit });;
  }

  @Get(':user_record_key')
  findByUserRecordKey(@Param('user_record_key') user_record_key: string) {
    return this.clientsService.findOne(user_record_key);
  }

}
