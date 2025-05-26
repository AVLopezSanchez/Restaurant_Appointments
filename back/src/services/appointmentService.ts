// En el servicio de turnos:

// Implementar una función que pueda retornar el arreglo completo de turnos.

// Implementar una función que pueda obtener el detalle de un turno por ID.

// Implementar una función que pueda crear un nuevo turno, siempre guardando, además, el ID del usuario que ha creado dicho turno. NO PUEDE HABER UN TURNO SIN ID DE USUARIO.

// Implementar una función que reciba el id de un turno específico y una vez identificado el turno correspondiente, cambiar su estado a “cancelled”.
import AppointmentDto from "../dtos/appointmentDto";
import { appointmentRepository } from "../repositories/appointmentRepository";
import { getUserByIdService } from "./userService";
import { Appointment } from "../entities/appointmentEntities";
import { Status } from "../interface/IAppointment";
import { CustonmError } from "../utils/customErrors";

export const getAppointmentService = async (): Promise<Appointment[]> => {
    const appointments: Appointment[] = await appointmentRepository.find();
    if (appointments.length === 0) throw new CustonmError(404, "No se encontraron turnos agendados");
    return appointments;
};

export const getAppointmentByIdSevice = async (id: number): Promise<Appointment> => {
    const findAppointment: Appointment | null = await appointmentRepository.findOneBy({ id });
    if (!findAppointment) throw Error(`Turno con Id: ${id} no encontrado`);
    return findAppointment;
};

export const newAppointmentService = async (data: AppointmentDto): Promise<Appointment> => {
    await getUserByIdService(data.userId);
    await appointmentRepository.validateExistingAppointment(data.userId, data.time, data.date);
    appointmentRepository.validtateAllowAppointment(data.date, data.time);

    const newAppointment: Appointment = appointmentRepository.create({
        date: data.date,
        time: data.time,
        user: {
            id: data.userId,
        },
    });
    await appointmentRepository.save(newAppointment);
    return newAppointment;
};

export const cancellAppointmentService = async (id: number): Promise<void> => {
    const appointmentFound: Appointment | null = await appointmentRepository.findOneBy({ id });
    if (!appointmentFound) throw new CustonmError(400, `El appointment con id ${id} no fue encontrado`);
    appointmentFound.status = Status.canselled;
    await appointmentRepository.save(appointmentFound);
};
