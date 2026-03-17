import { Module } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { AnalyticsController } from './analytics.controller';
import { DatabaseModule } from '@/database/database.module';
import { AlertsModule } from '@/alerts/alerts.module';
import { analyticsProviders } from './analytics.providers';
import { TransactionsModule } from '@/transactions/transactions.module';

@Module({
  imports:[TransactionsModule,AlertsModule,DatabaseModule],
  controllers: [AnalyticsController],
  providers: [...analyticsProviders,AnalyticsService],
})
export class AnalyticsModule {}
