import { DataSource } from "typeorm"
import { Watchlist } from "./entities/watchlist.entity"
import { DATA_SOURCE } from "@/database/constants"

export const watchlistProviders = [
    {
        provide: 'WATCHLIST_REPOSITORY',
        useFactory: (dataSource: DataSource) => dataSource.getRepository(Watchlist),
        inject: [DATA_SOURCE]
    }
]