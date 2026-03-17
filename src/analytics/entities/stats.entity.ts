import { Entity,Column,PrimaryColumn } from 'typeorm';

@Entity('clients_stats')
export class Stats {
    @PrimaryColumn()
    user_record_key: string;

    @Column('float')
    avg_amount: number;

    @Column('float')
    std_amount: number;

    @Column('int')
    n_tx: number;

    @Column('float')
    avg_hour: number;

    @Column('float')
    std_hour: number;
}
