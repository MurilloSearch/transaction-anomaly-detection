import {Entity, Column, CreateDateColumn, PrimaryColumn, ManyToOne, JoinColumn, OneToOne} from "typeorm";
import { Client } from "@/clients/entities/client.entity";
import { Transaction } from "@/transactions/entities/transaction.entity";

export enum AlertsType {
    WATCHLIST= 'WATCHLIST',
    ABNORMAL_TRANSACTION = 'ABNORMAL_TRANSACTION',    
}

export enum AlertStatus {
    NEW = 'NEW',
    IN_REVIEW = 'IN_REVIEW',
    RESOLVED = 'RESOLVED',
}
@Entity('alerts')
export class Alert {
    @PrimaryColumn()
    id: string;

    @Column({type: 'enum', enum: AlertsType})
    alert_type: AlertsType;

    @Column()
    description: string;

    @Column({type: 'enum', enum: AlertStatus})
    status: AlertStatus;

    @CreateDateColumn({type: 'timestamp', default: () => 'CURRENT_TIMESTAMP'})
    created_at?: Date;

    @ManyToOne(() => Client, c => c.alerts, { nullable: true })
    @JoinColumn({ name: 'user_record_key' })
    client?: Client;

    @Column({ nullable: true })
    user_record_key?: string;

    @OneToOne(() => Transaction, t => t.alert, { nullable: true })
    @JoinColumn({ name: 'transaction_record_key' })
    transaction?: Transaction;

    @Column({ nullable: true })
    transaction_record_key?: string;
}
