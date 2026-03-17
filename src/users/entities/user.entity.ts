import { Entity,Column,PrimaryGeneratedColumn,DeleteDateColumn } from "typeorm";

@Entity('users')
export class User {
    @PrimaryGeneratedColumn()
    id: string;

    @Column()
    firstname: string;

    @Column()
    lastname: string;

    @Column({unique: true})
    username: string;

    @Column({unique: true})
    useremail: string;

    @Column()
    userpassword: string;

    @DeleteDateColumn()
    deletedat?: Date;

}