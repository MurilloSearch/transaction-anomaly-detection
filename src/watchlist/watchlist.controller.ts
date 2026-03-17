import { Controller, Get, Param, Query, UseGuards } from '@nestjs/common';
import { WatchlistService } from './watchlist.service';
import { AuthGuard } from '@/auth/guard/auth.guard';

@UseGuards(AuthGuard)
@Controller('watchlist')
export class WatchlistController {
  constructor(private readonly watchlistService: WatchlistService) {}

  @Get()
  findAll(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ) {
    return this.watchlistService.findAll({page,limit});
  }

  @Get(':name')
  findOne(@Param('name') name: string) {
    return this.watchlistService.findOne(name);
  }

}
