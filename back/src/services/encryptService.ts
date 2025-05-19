import bcrypt from "bcrypt";

export const encryptService = async (password: string): Promise<string> => {
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);
    return hash;
};

export const compareService = async (
    password: string,
    hash: string
): Promise<void> => {
    const compare = await bcrypt.compare(password, hash);
    if (compare) throw Error("Contraseña verificada");
};
