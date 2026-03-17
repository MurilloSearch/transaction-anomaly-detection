import { DATA_SOURCE } from "@/database/constants";
import { DataSource } from "typeorm";
import { Anomalies } from "./entities/anomalies.entity";
import { Stats } from "./entities/stats.entity";

export const analyticsProviders = [
    {
        provide: 'ANOMALIES_REPOSITORY',
        useFactory: (dataSource: DataSource) => dataSource.getRepository(Anomalies),
        inject: [DATA_SOURCE],
    },{
        provide: 'STATS_REPOSITORY',
        useFactory: (dataSource: DataSource) => dataSource.getRepository(Stats),
        inject: [DATA_SOURCE],
    }
]