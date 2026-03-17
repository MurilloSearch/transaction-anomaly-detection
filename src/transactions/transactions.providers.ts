import { DataSource } from "typeorm";
import { Transaction } from "./entities/transaction.entity";
import { DATA_SOURCE } from "@/database/constants";

export const transactionsProviders = [
    {
        provide: 'TRANSACTION_REPOSITORY',
        useFactory: (dataSource: DataSource) => dataSource.getRepository(Transaction),
        inject: [DATA_SOURCE]
    }    
]