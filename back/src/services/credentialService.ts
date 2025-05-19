// En el servicio de credenciales:

import ICredential from "../interface/ICredential";
import { compareService, encryptService } from "./encryptService";

// Implementar una función que reciba username y password y cree un nuevo par de credenciales con estos datos. Debe retornar el ID del par de credenciales creado.

// Implementar una función que recibirá username y password, y deberá chequear si el nombre de usuario existe entre los datos disponibles y, si es así, si el password es correcto. En caso de que la validación sea exitosa, deberá retornar el ID de las credenciales.

const credentials: ICredential[] = [];

let identificador: number = 1;

export const getCredentialService = async (username: string, password: string): Promise<number> => {
    const encryptedPassword: string = await encryptService(password);
    const newCredential: ICredential = {
        id: identificador,
        username: username,
        password: encryptedPassword,
    };
    credentials.push(newCredential);
    identificador++;
    const credentialId: number = newCredential.id;
    return credentialId;
};

export const checkCredentialService = async (username: string, password: string, hash: string): Promise<number | undefined> => {
    const findUsername: ICredential | undefined = credentials.find((cred) => cred.username === username);
    if (findUsername) {
        await compareService(password, hash);
        return getCredentialService(username, password);
    }
};
