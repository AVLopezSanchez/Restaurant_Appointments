// En el servicio de usuarios:

// Implementar una función que pueda retornar el arreglo completo de usuarios.

// Implementar una función que pueda retornar un elemento del arreglo que haya sido identificado por id.

// Implementar una función que pueda crear un nuevo usuario dentro del arreglo PERO ten en cuenta que al momento de crear el usuario, debe crear su correspondiente par de credenciales llamando a la función correspondiente del servicio de credenciales. Al recibir de esta función el id de las credenciales, debe guardar el dato en la propiedad credentialsId.

import { AppDataSource } from "../config/data-source";
import CredentialDto from "../dtos/credentialDto";
import { UserDto, UserRegisterDto } from "../dtos/userDto";
import { User } from "../entities/userEntities";
import { userRepository } from "../repositories/userRepository";
import { checkCredentialService, chekUserExist, chekUserNotExist, getCredentialService } from "../services/credentialService";
import { validationUserAge } from "../utils/validationUserAge";

export const getUserService = async (): Promise<UserDto[]> => {
    const users = await userRepository.find({
        select: ["id", "name", "email"],
    });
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
    const userById = await userRepository.findOne({ where: { id: id }, relations: ["appointments"] });
    if (!userById) throw Error(`Usuario con id: ${id} no fue encontrado`);
    return userById;
};

export const registerUserService = async (user: UserRegisterDto): Promise<void> => {
    await chekUserExist(user.username);
    validationUserAge(user.username, user.birthday);

    await AppDataSource.transaction(async (EntityManager) => {
        const newUser = EntityManager.create(User, {
            name: user.name,
            email: user.email,
            birthdate: user.birthday,
            nDni: user.nDni,
            credentialsId: await getCredentialService(EntityManager, user.username, user.password),
        });
        const newUserSave = await EntityManager.save(newUser);
        return newUserSave;
    });
};

export const loginUserService = async (credentials: CredentialDto): Promise<UserDto | undefined> => {
    await chekUserNotExist(credentials.username);
    const userIdCompared: number | undefined = await checkCredentialService(credentials.username, credentials.password);
    if (userIdCompared) {
        const userCompared = await getUserByIdService(userIdCompared);
        return userCompared;
    }
};
