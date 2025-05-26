import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, OneToMany } from "typeorm";
import { Credential } from "./credentialsEntities";
import { Appointment } from "./appointmentEntities";

@Entity({ name: "users" })
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: "varchar", length: 100, nullable: false })
    name: string;

    @Column({ type: "varchar", length: 100, unique: true, nullable: false })
    email: string;

    @Column({ type: "date", nullable: false })
    birthdate: Date;

    @Column({ type: "integer", unique: true, nullable: false })
    nDni: number;

    @OneToOne(() => Credential)
    @JoinColumn()
    credentialsId: number;

    @OneToMany(() => Appointment, (appointment) => appointment.user)
    @JoinColumn()
    appointments: Appointment[];

    @CreateDateColumn()
    createAt?: Date;

    @UpdateDateColumn()
    updatedAt?: Date;
}
