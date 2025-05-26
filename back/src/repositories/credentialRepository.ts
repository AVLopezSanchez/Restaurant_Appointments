import { AppDataSource } from "../config/data-source";
import { Credential } from "../entities/credentialsEntities";

export const credentialRepository = AppDataSource.getRepository(Credential);
