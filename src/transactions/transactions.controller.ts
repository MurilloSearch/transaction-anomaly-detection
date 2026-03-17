import { Controller, Get, Post, Body, Patch, Param, Query, UseGuards } from '@nestjs/common';
import { TransactionsService } from './transactions.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { UpdateTransactionDto } from './dto/update-transaction.dto';
import { AuthGuard } from '@/auth/guard/auth.guard';
@UseGuards(AuthGuard)
@Controller('transactions')
export class TransactionsController {
  constructor(private readonly transactionsService: TransactionsService) { }

  @Post()
  create(@Body() body: CreateTransactionDto | CreateTransactionDto[]) {
    return this.transactionsService.create(body);
  }

  @Get()
  findAll(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ) {
    return this.transactionsService.findAll({ page, limit });;
  }

  @Get('transaction/:transaction_record_key')
  findOne(@Param('transaction_record_key') transaction_record_key: string) {
    return this.transactionsService.findOne(transaction_record_key);
  }

  @Get('user/:user_record_key')
  async getAnomaliesByUserRecordKey(
    @Param('user_record_key') user_record_key: string,
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ) {
    return this.transactionsService.findByUserRecordKey(user_record_key, { page, limit });
  }

}
