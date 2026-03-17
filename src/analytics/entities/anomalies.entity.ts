import {Entity, Column, PrimaryColumn} from 'typeorm';

@Entity('anomalies')
export class Anomalies{
    @PrimaryColumn()
    transaction_record_key: string;

    @Column()
    user_record_key: string;

    @Column({type: 'timestamp'})
    created_at: Date;

    @Column('float')
    amount_diff: number;

    @Column('float')
    hour_diff: number;

    @Column('float')
    tx_rate_user: number;

}