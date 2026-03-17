import { Module } from '@nestjs/common';
import { AlertsService } from './alerts.service';
import { AlertsController } from './alerts.controller';
import { DatabaseModule } from '@/database/database.module';
import { alertsProviders } from './alerts.providers';

@Module({
  imports: [DatabaseModule],
  controllers: [AlertsController],
  providers: [...alertsProviders,AlertsService],
  exports:[...alertsProviders,AlertsService],
})
export class AlertsModule {}
