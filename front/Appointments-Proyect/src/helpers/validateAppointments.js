import { diffDays, diffHours, format } from "@formkit/tempo";

export const validateAppointments = (input) => {
    const errors = {};

    const today = new Date();

    const isPast = diffDays(input.date, today);
    const hoursDiference = diffHours(input.date, today, "round");
    const dayOfWeeek = format(input.date, "dddd", "en");
    if (isPast < 0) {
        errors.date = "No se puede agendar en dias pasados";
    } else if (hoursDiference < 24) {
        errors.date = "No se puede agendar turnos con menos de 24 horas de diferencia";
    } else if (dayOfWeeek === "Saturday" || dayOfWeeek === "Sunday") {
        errors.date = "No se puede agendar turnos fines de semana";
    }

    const [hour] = input.time.split(":").map(Number);
    if (hour < 6 || hour > 20) {
        errors.time = "No se puede agendar turnos antes de las 6am o despues de las 10pm";
    }

    return errors;
};
