import { AppDataSource } from "../config/data-source";
import { User } from "../entities/userEntities";

export const userRepository = AppDataSource.getRepository(User);
