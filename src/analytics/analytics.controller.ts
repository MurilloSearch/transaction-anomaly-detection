import { Controller, Get, Param, Query, UseGuards } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { AuthGuard } from '@/auth/guard/auth.guard';

@UseGuards(AuthGuard)
@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) { }

  @Get('runModel')
  findAll(
  ) {
    return this.analyticsService.analyzeTransactions();;
  }

  @Get('anomalies')
  async getAnomalies(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ) {
    return this.analyticsService.getAnomalies({ page, limit });
  }

  @Get('anomalies/transaction/:transaction_record_key')
  async getAnomaliesByTransactionRecordKey(
    @Param('transaction_record_key') transaction_record_key: string,
  ) {
    return this.analyticsService.getAnomaliesByTransactionRecordKey(transaction_record_key);
  }

  @Get('anomalies/user/:user_record_key')
  async getAnomaliesByUserRecordKey(
    @Param('user_record_key') user_record_key: string,
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ) {
    return this.analyticsService.getAnomaliesByUserRecordKey(user_record_key, { page, limit });
  }

  @Get('metrics')
  async getMetrics(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ) {
    return this.analyticsService.getMetrics({ page, limit });
  }

  @Get('metrics/:user_record_key')
  async getMetricsByUserRecordKey(
    @Param('user_record_key') user_record_key: string,
  ) {
    return this.analyticsService.getMetricsByUserRecordKey(user_record_key);
  }

}
