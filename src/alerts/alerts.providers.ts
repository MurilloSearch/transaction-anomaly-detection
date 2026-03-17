import { DataSource } from "typeorm";
import { Alert } from "./entities/alert.entity";
import { DATA_SOURCE } from "@/database/constants";

export const alertsProviders = [
    {
        provide: 'ALERTS_REPOSITORY',
        useFactory: (dataSource: DataSource) => dataSource.getRepository(Alert),
        inject: [DATA_SOURCE]
    }
];