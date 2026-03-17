import { Entity,Column, PrimaryColumn } from "typeorm";

@Entity()
export class Watchlist {
    @PrimaryColumn()
    id: string;

    @Column()
    name: string;

    @Column()
    category: string;

    @Column()
    list_source: string;
}
