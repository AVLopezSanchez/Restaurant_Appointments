// En el servicio de usuarios:

// Implementar una función que pueda retornar el arreglo completo de usuarios.

// Implementar una función que pueda retornar un elemento del arreglo que haya sido identificado por id.

// Implementar una función que pueda crear un nuevo usuario dentro del arreglo PERO ten en cuenta que al momento de crear el usuario, debe crear su correspondiente par de credenciales llamando a la función correspondiente del servicio de credenciales. Al recibir de esta función el id de las credenciales, debe guardar el dato en la propiedad credentialsId.

import { UserDto, UserRegisterDto } from "../dtos/userDto";
import IUser from "../interface/IUser";
import { getCredentialService } from "../services/credentialService";

const users: IUser[] = [];

let identificador: number = 1;

export const getUserService = async (): Promise<UserDto[]> => {
    const arrayUsers = users.map((user) => {
        const objetUser = {
            id: user.id,
            name: user.name,
            email: user.email,
        };
        return objetUser;
    });
    return arrayUsers;
};

export const getUserByIdService = async (id: number): Promise<UserDto | undefined> => {
    const userById = users.find((user) => user.id === id);
    if (!userById) throw Error(`Usuario con id: ${id} no fue encontrado`);
    return userById;
};

export const registerUserService = async (data: UserRegisterDto): Promise<IUser> => {
    const newUser: IUser = {
        id: identificador,
        name: data.name,
        email: data.email,
        birthdate: new Date(data.birthday),
        nDni: data.nDni,
        credentialsId: await getCredentialService(data.username, data.password),
    };
    users.push(newUser);
    identificador++;
    return newUser;
};
