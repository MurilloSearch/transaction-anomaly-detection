import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CreateAlertDto } from './dto/create-alert.dto';
import { UpdateAlertDto } from './dto/update-alert.dto';
import { Repository } from 'typeorm';
import { Alert } from './entities/alert.entity';
import { UpdateResult } from 'typeorm/browser';
@Injectable()
export class AlertsService {

  constructor(
    @Inject('ALERTS_REPOSITORY')
    private alertRepository: Repository<Alert>,
  ){}

  async createWatchlistAlert({status,alert_type,description,user_record_key}: CreateAlertDto): Promise<Alert> {
    const alert = this.alertRepository.create({status,alert_type, description, user_record_key});
    return await this.alertRepository.save(alert);
  }

  async findAll({page, limit}:{page: number, limit: number}) {
    const [data, total] = await this.alertRepository.findAndCount({
      skip: (page-1)*limit,
      take:limit,
    });
    return{data, total, page, lastPage: Math.ceil(total/limit)};
  }

  async findOne(id: string): Promise<Alert> {
    const res =  await this.alertRepository.findOneBy({id: id});
    if(!res){
      throw new NotFoundException(`Alert with id ${id} not found`);
    }
    return res;
  }

  async update(id: number, updateAlertDto: UpdateAlertDto): Promise<UpdateResult> {
    return await this.alertRepository.update(id, updateAlertDto);
  }

}
