import { Module } from '@nestjs/common';
import { WatchlistService } from './watchlist.service';
import { WatchlistController } from './watchlist.controller';
import { DatabaseModule } from '@/database/database.module';
import { watchlistProviders } from './watchlist.providers';

@Module({
  imports:[DatabaseModule],
  controllers: [WatchlistController],
  providers: [...watchlistProviders,WatchlistService],
  exports:[WatchlistService],
})
export class WatchlistModule {}
