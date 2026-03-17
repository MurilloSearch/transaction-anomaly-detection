import { Entity,Column,PrimaryColumn, OneToMany } from "typeorm";
import { Transaction } from "@/transactions/entities/transaction.entity";
import { Alert } from "@/alerts/entities/alert.entity";

@Entity('clients')
export class Client {
    
    @PrimaryColumn()
    user_record_key: string;

    @Column()
    username: string;

    @Column()
    alias: string;

    @Column()
    bank: string;

    @Column({unique: true})
    clabe: string;

    @Column({default: true})
    is_active: boolean;

    @Column({type: 'timestamp', default: () => 'CURRENT_TIMESTAMP'})
    created_at?: Date;

    @OneToMany(() => Transaction, t => t.client)
    transactions: Transaction[];

    @OneToMany(() => Alert, a => a.client)
    alerts: Alert[];

}
