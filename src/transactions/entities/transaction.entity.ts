import { Entity,Column, ManyToOne, JoinColumn,CreateDateColumn ,UpdateDateColumn,PrimaryColumn, OneToOne } from "typeorm";
import { Client } from "@/clients/entities/client.entity";
import { Alert } from "@/alerts/entities/alert.entity";

export enum TransactionStatus {
  PAID = 'PAID',
  PENDING = 'PENDING',
  FAILED = 'FAILED',
}
@Entity('transactions')
export class Transaction {

    @PrimaryColumn()
    transaction_record_key: string;

    @Column()
    amount: number;

    @Column()
    currency: string;

    @Column()
    beneficiary_name: string;

    @Column()
    beneficiary_clabe: string;

    @Column()
    institution_code: string;

    @Column()
    transaction_type: string;

    @Column({type: 'enum', enum: TransactionStatus})
    status: TransactionStatus;

    @Column()
    numeric_ref: string;

    @Column()
    method_name: string;

    @CreateDateColumn({type: 'timestamp', default: () => 'CURRENT_TIMESTAMP'})
    created_at?: Date;

    @UpdateDateColumn({type: 'timestamp'})
    updated_at?: Date;

    @ManyToOne(() => Client, c => c.transactions)
    @JoinColumn({ name: 'user_record_key' })
    client: Client;

    @Column()
    user_record_key: string;

    @OneToOne(() => Alert, a => a.transaction)
    alert: Alert;

}
