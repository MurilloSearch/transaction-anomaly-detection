import { Injectable, Inject } from '@nestjs/common';
import { Watchlist } from './entities/watchlist.entity'; 
import { Repository } from 'typeorm';


@Injectable()
export class WatchlistService {

  constructor(
    @Inject('WATCHLIST_REPOSITORY')
    private watchlistRepository: Repository<Watchlist>,
  ){}

  async findAll({page, limit}: {page: number, limit: number}) {
    const [data, total] = await this.watchlistRepository.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
    });

    return{
      data,
      total,
      page,
      lastPage: Math.ceil(total / limit),
    }
  }

  async findOne(name: string) {
    const query= `
    SELECT *,
    similarity(unaccent(name), unaccent(lower($1))) AS sim
    FROM watchlist
    WHERE similarity(unaccent(name), unaccent(lower($1))) > 0.7
    ORDER BY sim DESC;
    `;
    const result = await this.watchlistRepository.query(query,[name.toLowerCase()]);
    return result;
  }


}
