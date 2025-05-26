import { diffDays, diffHours, format } from "@formkit/tempo";
import { AppDataSource } from "../config/data-source";
import { Appointment } from "../entities/appointmentEntities";
import { CustonmError } from "../utils/customErrors";

export const appointmentRepository = AppDataSource.getRepository(Appointment).extend({
    validtateAllowAppointment: function (date: Date, time: string): void {
        const today: Date = new Date();

        const isPast: number = diffDays(date, today);
        if (isPast < 0) throw new CustonmError(400, "Nos se puede agendar turnos en dias pasados");

        const hoursDiference: number = diffHours(date, today, "round");
        if (hoursDiference < 24) throw new CustonmError(400, "No se puede agendar turnos con menos de 24 horas de diferencia");

        const dayOfWeeek: string = format(date, "dddd", "en");
        if (dayOfWeeek === "Saturday" || dayOfWeeek === "Sunday") throw new CustonmError(400, "No se puede agendar turnos fines de semana");

        const [hour] = time.split(":").map(Number);
        if (hour < 6 || hour > 20) throw new CustonmError(400, "No se puede agendar turnos antes de las 6am o despues de las 10pm");
    },

    validateExistingAppointment: async function (userId: number, time: string, date: Date): Promise<void> {
        const appointment: Appointment | null = await this.findOne({ where: { user: { id: userId }, time: time, date: date } });
        if (appointment) throw new CustonmError(400, `La cita con ${date} y time ${time} para el usuario con id ${userId} ya existe`);
    },
});
