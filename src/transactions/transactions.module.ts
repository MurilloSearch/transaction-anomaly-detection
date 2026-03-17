import { Module } from '@nestjs/common';
import { TransactionsService } from './transactions.service';
import { TransactionsController } from './transactions.controller';
import { DatabaseModule } from '@/database/database.module';
import { transactionsProviders } from './transactions.providers';

@Module({
  imports:[DatabaseModule],
  controllers: [TransactionsController],
  providers: [...transactionsProviders,TransactionsService],
  exports:[...transactionsProviders],
})
export class TransactionsModule {}
