import "@formkit/tempo";
import { diffYears } from "@formkit/tempo";
import { CustonmError } from "./customErrors";

export const validationUserAge = (username: string, birthday: Date) => {
    const difYear = diffYears(new Date(), birthday);
    if (difYear <= 0) throw new CustonmError(400, `Año de nacimiento incorrecto el usuario ${username} no puede ser del futuro`);
    if (difYear > 1 && difYear < 18) throw new CustonmError(400, `El usuario ${username} no puede ser menor de edad`);
};
