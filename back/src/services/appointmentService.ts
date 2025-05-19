// En el servicio de turnos:

// Implementar una función que pueda retornar el arreglo completo de turnos.

// Implementar una función que pueda obtener el detalle de un turno por ID.

// Implementar una función que pueda crear un nuevo turno, siempre guardando, además, el ID del usuario que ha creado dicho turno. NO PUEDE HABER UN TURNO SIN ID DE USUARIO.

// Implementar una función que reciba el id de un turno específico y una vez identificado el turno correspondiente, cambiar su estado a “cancelled”.
import AppointmentDto from "../dtos/appointmentDto";
import { IAppointment, Status } from "../interface/IAppointment";
import { getUserByIdService } from "./userService";

const appointments: IAppointment[] = [];
let identificador: number = 1;

export const getAppointmentService = async (): Promise<IAppointment[]> => {
    return appointments;
};

export const getAppointmentByIdSevice = async (id: number): Promise<IAppointment> => {
    const findAppointment = appointments.find((appointment) => appointment.id === id);
    if (!findAppointment) throw Error(`Turno con Id: ${id} no encontrado`);
    return findAppointment;
};

export const newAppointmentService = async (data: AppointmentDto): Promise<IAppointment> => {
    const userFound = await getUserByIdService(data.userId);
    const appointmentFound = appointments.find(
        (app) => app.userId === data.userId && app.time === data.time && new Date(app.date.getTime()) === new Date(data.date.getTime())
    );
    if (appointmentFound) throw Error("El turno que se esta intentando crear ya fue creado");
    const newAppointment: IAppointment = {
        id: identificador,
        date: new Date(data.date),
        time: data.time,
        status: Status.active,
        userId: userFound?.id || 0,
    };
    appointments.push(newAppointment);
    identificador++;
    return newAppointment;
};

export const cancellAppointmentService = async (id: number): Promise<void> => {
    const appointmentFound = await getAppointmentByIdSevice(id);
    appointmentFound.status = Status.canselled;
};
