import { Inject, Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { UpdateTransactionDto } from './dto/update-transaction.dto';
import { Transaction } from './entities/transaction.entity';
import { Repository } from 'typeorm';
import { UpdateResult } from 'typeorm/browser';

@Injectable()
export class TransactionsService {
  
  constructor(
    @Inject('TRANSACTION_REPOSITORY')
    private transactionRepository: Repository<Transaction>,
  ){}

  async create(data: CreateTransactionDto | CreateTransactionDto[]): Promise<Transaction | Transaction[]> {
    if (Array.isArray(data)) {
          for (const transaction of data) {
            let exist = await this.findOneWithoutException(transaction.transaction_record_key)
            if (exist) {
              throw new BadRequestException('Transaction already exists')
            }
          }
    
          const transactions = this.transactionRepository.create(data);
          return await this.transactionRepository.save(transactions);
        } else {
          let transaction = await this.findOneWithoutException(data.transaction_record_key)
          if (transaction) {
            throw new BadRequestException('Transaction already exists')
          }
          transaction = this.transactionRepository.create(data);
          return await this.transactionRepository.save(transaction);
        }
  }

  async findAll({ page, limit }: { page: number; limit: number }) {
    const [data, total] = await this.transactionRepository.findAndCount({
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

  async findOneWithoutException(transaction_record_key: string){
    return await this.transactionRepository.findOneBy({ user_record_key: transaction_record_key });
  }

async findByUserRecordKey(user_record_key: string, {page = 1, limit = 10,}: { page: number; limit: number }
): Promise<{data: Transaction[]; total: number; page: number; lastPage: number;}> 
{
  const [data, total] = await this.transactionRepository.findAndCount({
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

  async findOne(transaction_record_key: string): Promise<Transaction> {
    const transaction = await this.transactionRepository.findOneBy({transaction_record_key: transaction_record_key})
    
    if(!transaction){
      throw new NotFoundException(`Transaction with transaction_record_key ${transaction_record_key} not found`);
    }
    
    return transaction;
  }

  async update(transaction_record_key: string, updateTransactionDto: UpdateTransactionDto): Promise<UpdateResult> {
    if ('transaction_record_key' in updateTransactionDto) {
      delete updateTransactionDto['transaction_record_key'];
    }
    return await this.transactionRepository.update(transaction_record_key, updateTransactionDto);
  }

}
