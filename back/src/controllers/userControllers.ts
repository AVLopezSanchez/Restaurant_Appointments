import { Request, Response } from "express";
import { UserDto, UserRegisterDto } from "../dtos/userDto";
import { getUserByIdService, getUserService, loginUserService, registerUserService } from "../services/userService";
import CredentialDto from "../dtos/credentialDto";
import { PostgresError } from "../interface/IPostgresErrors";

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
        res.status(200).json({ message: `Usuario con id: ${req.params.id} encontrado`, data: userFound });
    } catch (error) {
        res.status(404).json({ message: "Ocurrio un error", error: error instanceof Error ? error.message : "Error desconocido" });
    }
};

export const userRegisterController = async (req: Request<unknown, unknown, UserRegisterDto>, res: Response): Promise<void> => {
    try {
        const body = req.body;
        const newUser: void = await registerUserService(body);
        res.status(201).json({ message: "Usuario registrado con exito", data: newUser });
    } catch (error) {
        const err = error as PostgresError;
        res.status(400).json({
            message: "Ocurrio un error",
            error: error instanceof Error ? (err.detail ? err.detail : err.message) : "Error desconocido",
        });
    }
};

export const userLoginController = async (req: Request<unknown, unknown, CredentialDto>, res: Response) => {
    try {
        const body = req.body;
        const user = await loginUserService(body);
        res.status(200).json({ message: "Usuarios logeado con exito", login: true, user: user });
    } catch (error) {
        res.status(400).json({ message: "Ocurrio un error", error: error instanceof Error ? error.message : "Error desconocido" });
    }
};
