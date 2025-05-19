import { Request, Response } from "express";
import { UserDto, UserRegisterDto } from "../dtos/userDto";
import { getUserByIdService, getUserService, registerUserService } from "../services/userService";
import IUser from "../interface/IUser";

export const getUserController = async (req: Request, res: Response): Promise<void> => {
    try {
        const users: UserDto[] = await getUserService();
        res.status(200).json({ message: "Listado de usuarios recibidos correctamente", data: users });
    } catch (error) {
        res.status(500).json({ message: "Ocurrio un error", error: error instanceof Error ? error.message : "Error desconocido" });
    }
};

export const getUserByIdController = async (req: Request<{ id: string }>, res: Response): Promise<void> => {
    try {
        const userFound: UserDto | undefined = await getUserByIdService(parseInt(req.params.id, 10));
        res.status(200).json({ message: `Usuario con id: ${req.params.id} recibido correctamente`, data: userFound });
    } catch (error) {
        res.status(500).json({ message: "Ocurrio un error", error: error instanceof Error ? error.message : "Error desconocido" });
    }
};

export const userRegisterController = async (req: Request<unknown, unknown, UserRegisterDto>, res: Response): Promise<void> => {
    try {
        const body = req.body;
        const newUser: IUser = await registerUserService(body);
        res.status(200).json({ message: "Usuario registrado correctamente", data: newUser });
    } catch (error) {
        res.status(500).json({ message: "Ocurrio un error", error: error instanceof Error ? error.message : "Error desconocido" });
    }
};

export const userLoginController = async (req: Request, res: Response) => {
    res.status(200).json({ message: "Usuarios logeado correctamente" });
};
