import bcrypt from "bcrypt";

export const encryptUtil = async (password: string): Promise<string> => {
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);
    return hash;
};

export const compareUtil = async (password: string, hash: string): Promise<boolean> => {
    const compare: boolean = await bcrypt.compare(password, hash);
    return compare;
};
