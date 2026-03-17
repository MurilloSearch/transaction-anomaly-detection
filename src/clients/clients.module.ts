import { Module } from '@nestjs/common';
import { ClientsService } from './clients.service';
import { ClientsController } from './clients.controller';
import { DatabaseModule } from '@/database/database.module';
import { clientsProviders } from './clients.providers';
import { AlertsModule } from '@/alerts/alerts.module';
import { WatchlistModule } from '@/watchlist/watchlist.module';
@Module({
  imports: [AlertsModule,WatchlistModule,DatabaseModule],
  controllers: [ClientsController],
  providers: [...clientsProviders,ClientsService],
})
export class ClientsModule {}
