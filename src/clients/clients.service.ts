import { Injectable, Inject, NotFoundException, BadRequestException } from '@nestjs/common';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import { Repository } from 'typeorm';
import { Client } from './entities/client.entity';
import { UpdateResult } from 'typeorm/browser';
import { AlertsService } from '@/alerts/alerts.service';
import { WatchlistService } from '@/watchlist/watchlist.service';
import { AlertsType, AlertStatus } from '@/alerts/entities/alert.entity';

@Injectable()
export class ClientsService {
  constructor(
    @Inject('CLIENT_REPOSITORY')
    private clientRepository: Repository<Client>,
    private readonly alertsService: AlertsService,
    private readonly watchlistService: WatchlistService,
  ) { }

  async create(data: CreateClientDto | CreateClientDto[]): Promise<Client | Client[]> {
    if (Array.isArray(data)) {
      let result:Client[] = [];
      for (const client of data) {
        
        let exist = await this.findOneWithoutException(client.user_record_key)
        
        if (exist) {
          throw new BadRequestException('User already exists')
        }
        
        let newClient = this.clientRepository.create(client);
        newClient = await this.clientRepository.save(client);
        result.push(newClient);
        
        const matches = await this.watchlistService.findOne(client.username);
        
        if (matches.length > 0) {

            await this.alertsService.createWatchlistAlert({
              status : AlertStatus.NEW,
              alert_type : AlertsType.WATCHLIST,
              description : `Client ${client.username} matched with watchlist`,
              user_record_key : client.user_record_key
            });
        }
      
      }

      return result;

    } else {
     
      let exist = await this.findOneWithoutException(data.user_record_key)
      
      if (exist) {
        throw new BadRequestException('User already exists')
      }



      data = this.clientRepository.create(data);
      let res = await this.clientRepository.save(data);

      const matches = await this.watchlistService.findOne(data.username);
      if (matches.length > 0) {
          await this.alertsService.createWatchlistAlert({
            status : AlertStatus.NEW,
            alert_type : AlertsType.WATCHLIST,
            description : `Client ${data.username} matched with watchlist`,
            user_record_key : data.user_record_key
          });
      }
      return res;
    }
  }

  async findAll({ page, limit }: { page: number; limit: number }) {
    const [data, total] = await this.clientRepository.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
    });

    return {
      data,
      total,
      page,
      lastPage: Math.ceil(total / limit),
    };
  }

  async findOneWithoutException(user_record_key: string){
    return await this.clientRepository.findOneBy({ user_record_key: user_record_key });
  }

  async findOne(user_record_key: string): Promise<Client> {
    const client = await this.clientRepository.findOneBy({ user_record_key: user_record_key });
    if (!client) {
      throw new NotFoundException(`Client with user_record_key ${user_record_key} not found`);
    }
    return client;
  }

  async update(user_record_key: string, updateClientDto: UpdateClientDto): Promise<UpdateResult> {
    if ('user_record_key' in updateClientDto) {
      delete updateClientDto['user_record_key'];
    }
    return await this.clientRepository.update(user_record_key, updateClientDto);
  }
}
