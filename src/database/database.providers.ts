import { DataSource } from "typeorm";
import { DATA_SOURCE } from "./constants";
import {User} from "@/users/entities/user.entity";
import{Client} from "@/clients/entities/client.entity";
import { Transaction } from "@/transactions/entities/transaction.entity";
import { Watchlist } from "@/watchlist/entities/watchlist.entity";
import { Alert } from "@/alerts/entities/alert.entity";
import { Anomalies } from "@/analytics/entities/anomalies.entity";
import { Stats } from "@/analytics/entities/stats.entity";


export const databaseProviders = [
    {
        provide: DATA_SOURCE,
        useFactory: async () => {
            const dataSource = new DataSource({
                type: 'postgres',
                host: 'localhost',
                port: 5432,
                username: 'postgres',
                password: 'password',
                database: 'AnomalyDetection',
                entities: [User,Client,Transaction,Watchlist,Alert,Anomalies,Stats],
                synchronize: false,                
            });
            return dataSource.initialize();
        }
    }
]