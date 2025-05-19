import { Request, Response } from "express";
import { IAppointment } from "../interface/IAppointment";
import { cancellAppointmentService, getAppointmentByIdSevice, getAppointmentService, newAppointmentService } from "../services/appointmentService";
import AppointmentDto from "../dtos/appointmentDto";

export const getAppointmentsController = async (req: Request, res: Response): Promise<void> => {
    try {
        const appointmentsList: IAppointment[] = await getAppointmentService();
        res.status(200).json({ message: "Turnos recibidos correctamente", data: appointmentsList });
    } catch (error) {
        res.status(500).json({ message: "Ocurrio un error", error: error instanceof Error ? error.message : "Error desconocido" });
    }
};

export const getAppointmenByIdController = async (req: Request<{ id: string }>, res: Response): Promise<void> => {
    try {
        const appointmentFound: IAppointment = await getAppointmentByIdSevice(parseInt(req.params.id, 10));
        res.status(200).json({ message: `Turno con id: ${req.params.id} optenido correctamente`, data: appointmentFound });
    } catch (error) {
        res.status(500).json({ message: "Ocurrio un error", error: error instanceof Error ? error.message : "Error desconocido" });
    }
    res.status(200).json({ message: "Turno con id recibido correctamente" });
};

export const appointmentAddController = async (req: Request<unknown, unknown, AppointmentDto>, res: Response): Promise<void> => {
    try {
        const body = req.body;
        const newAppointment: AppointmentDto = await newAppointmentService(body);
        res.status(200).json({ message: "Turno agendado correctamente", data: newAppointment });
    } catch (error) {
        res.status(500).json({ message: "Ocurrio un error", error: error instanceof Error ? error.message : "Error desconocido" });
    }
};

export const appointmentsCancelController = async (req: Request<{ id: string }>, res: Response): Promise<void> => {
    try {
        const appointmentCancelled = await cancellAppointmentService(parseInt(req.params.id, 10));
        res.status(200).json({ message: `Turno con id: ${req.params.id} cancelado correctamente`, data: appointmentCancelled });
    } catch (error) {
        res.status(500).json({ message: "Ocurrio un error", error: error instanceof Error ? error.message : "Error desconocido" });
    }
};
