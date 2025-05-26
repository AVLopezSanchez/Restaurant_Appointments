import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { User } from "./userEntities";
import { Status } from "../interface/IAppointment";

@Entity("appointments")
export class Appointment {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: "date", nullable: false })
    date: Date;

    @Column({ type: "varchar", length: 5, nullable: false })
    time: string;

    @Column({ type: "varchar", nullable: false, default: Status.active })
    status: Status;

    @ManyToOne(() => User, (user) => user.appointments)
    @JoinColumn()
    user: User;

    @CreateDateColumn()
    createAt: Date;

    @UpdateDateColumn()
    updateAt: Date;
}
