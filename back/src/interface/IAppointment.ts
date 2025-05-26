// Appointment:
export interface IAppointment {
    id: number;
    date: Date;
    time: string;
    status: Status;
    userId: number;
}

export enum Status {
    active = "active",
    canselled = "canselled",
}
