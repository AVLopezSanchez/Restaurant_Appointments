// En el servicio de credenciales:

import { EntityManager } from "typeorm";
import { Credential } from "../entities/credentialsEntities";
import { credentialRepository } from "../repositories/credentialRepository";
import { compareUtil, encryptUtil } from "../utils/encryptUtil";

// Implementar una función que reciba username y password y cree un nuevo par de credenciales con estos datos. Debe retornar el ID del par de credenciales creado.

// Implementar una función que recibirá username y password, y deberá chequear si el nombre de usuario existe entre los datos disponibles y, si es así, si el password es correcto. En caso de que la validación sea exitosa, deberá retornar el ID de las credenciales.

export const chekUserExist = async (username: string): Promise<void> => {
    const userExist: Credential | null = await credentialRepository.findOne({ where: { username } });
    if (userExist) throw Error(`El usuario ${username} ya existe, intente con otro nombre de usuario`);
};

export const chekUserNotExist = async (username: string): Promise<void> => {
    const userExist: Credential | null = await credentialRepository.findOne({ where: { username } });
    if (!userExist) throw Error(`El usuario ${username} no fue encontrado`);
};

export const getCredentialService = async (EntityManager: EntityManager, username: string, password: string): Promise<number> => {
    const encryptedPassword: string = await encryptUtil(password);
    const newCredential: Credential = EntityManager.create(Credential, {
        username: username,
        password: encryptedPassword,
    });
    const savedCredential = await EntityManager.save(newCredential);
    return savedCredential.id;
};

export const checkCredentialService = async (username: string, password: string): Promise<number | undefined> => {
    const credentialFound: Credential | null = await credentialRepository.findOneBy({ username });
    if (credentialFound) {
        const compare = await compareUtil(password, credentialFound.password);
        if (compare) {
            return credentialFound.id;
        } else throw new Error("Constraseña invalida");
    }
};
