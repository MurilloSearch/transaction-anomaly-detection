import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Anomalies } from './entities/anomalies.entity';
import { Stats } from './entities/stats.entity';
import axios from 'axios';
import { json2csv } from 'json-2-csv';
import * as fs from 'fs';
import FormData from 'form-data';
import { Transaction } from '@/transactions/entities/transaction.entity';
import { Alert } from '@/alerts/entities/alert.entity';

@Injectable()
export class AnalyticsService {
  constructor(
    @Inject('STATS_REPOSITORY')
    private statsRepository: Repository<Stats>,
    @Inject('ANOMALIES_REPOSITORY')
    private anomaliesRepository: Repository<Anomalies>,
    @Inject('TRANSACTION_REPOSITORY')
    private transactionRepository: Repository<Transaction>,
    @Inject('ALERTS_REPOSITORY')
    private alertsRepository: Repository<Alert>,

  ) { }

  async analyzeTransactions() {
    const transactions = await this.transactionRepository.query('SELECT * FROM transactions');
    const formattedTransactions = transactions.map(t => ({
      ...t,
      created_at: t.created_at instanceof Date
        ? t.created_at.toISOString().slice(0, 19).replace('T', ' ')
        : t.created_at,
    }));
    const csv = json2csv(formattedTransactions)
    const filePath = './tmp/transactions.csv';
    fs.writeFileSync(filePath, csv);

    const formData = new FormData();
    formData.append('file', fs.createReadStream(filePath));

    const { data } = await axios.post(
      'http://localhost:8000/predict',
      formData,
      { headers: formData.getHeaders() },
    );

    const stats = data.metrics;
    const anomalies = data.anomalies;
    const anomalies_count = data.anomalies_count;

    fs.unlinkSync(filePath);

    for (const stat of stats) {
      await this.statsRepository.query(
        `
    INSERT INTO clients_stats (user_record_key, avg_amount, std_amount, n_tx, avg_hour, std_hour)
    VALUES ($1, $2, $3, $4, $5, $6)
    ON CONFLICT (user_record_key) DO UPDATE
    SET avg_amount = EXCLUDED.avg_amount,
        std_amount = EXCLUDED.std_amount,
        n_tx = EXCLUDED.n_tx,
        avg_hour = EXCLUDED.avg_hour,
        std_hour = EXCLUDED.std_hour;
    `,
        [
          stat.user_record_key,
          stat.avg_amount,
          stat.std_amount,
          stat.n_tx,
          stat.avg_hour,
          stat.std_hour,
        ],
      );
    }

    for (const anomalie of anomalies) {
      await this.anomaliesRepository.query(
        `
      INSERT INTO anomalies (transaction_record_key, user_record_key, created_at, amount_diff, hour_diff, tx_rate_user)
      VALUES ($1, $2, $3, $4, $5, $6)
      ON CONFLICT (transaction_record_key) 
      DO NOTHING
      `,
        [anomalie.transaction_record_key, anomalie.user_record_key, anomalie.created_at, anomalie.amount_diff, anomalie.hour_diff, anomalie.tx_rate_user],
      );

      await this.alertsRepository.query(
        `
      INSERT INTO alerts (alert_type, description, status, created_at, user_record_key, transaction_record_key)
      VALUES ($1, $2, $3, $4, $5, $6)
      ON CONFLICT (transaction_record_key) 
      DO NOTHING
      `,
        ['ABNORMAL_TRANSACTION', 'Anomalous transaction detected', 'NEW', new Date(), anomalie.user_record_key, anomalie.transaction_record_key],
      );
    }

    return data;
  }

  async getAnomalies({ page, limit }: { page: number; limit: number }) {
    const [data, total] = await this.anomaliesRepository.findAndCount({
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

  async getAnomaliesByTransactionRecordKey(transaction_record_key: string): Promise<Anomalies> {
      const transaction = await this.anomaliesRepository.findOneBy({transaction_record_key: transaction_record_key})
      
      if(!transaction){
        throw new NotFoundException(`Transaction with transaction_record_key ${transaction_record_key} not found`);
      }
      
      return transaction;
    }

async getAnomaliesByUserRecordKey(user_record_key: string, {page = 1, limit = 10,}: { page: number; limit: number }
): Promise<{data: Anomalies[]; total: number; page: number; lastPage: number;}> 
{
  const [data, total] = await this.anomaliesRepository.findAndCount({
    where: { user_record_key },
    skip: (page - 1) * limit,
    take: limit,
    order: { created_at: 'DESC' }, // opcional, si tienes campo de fecha
  });

  if (!data.length) {
    throw new NotFoundException(
      `No transactions found with user_record_key ${user_record_key}`,
    );
  }

  return {
    data,
    total,
    page,
    lastPage: Math.ceil(total / limit),
  };
}

  async getMetrics({ page, limit }: { page: number; limit: number }) {
    const [data, total] = await this.statsRepository.findAndCount({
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

  async getMetricsByUserRecordKey(user_record_key: string): Promise<Stats> {
    const user = await this.statsRepository.findOneBy({user_record_key: user_record_key})
    
    if(!user){
      throw new NotFoundException(`Transaction with user_record_key ${user_record_key} not found`);
    }
    
    return user;
  }
}

