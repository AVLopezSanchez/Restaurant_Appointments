import { DataSource } from "typeorm";
import { User } from "../entities/userEntities";
import { Credential } from "../entities/credentialsEntities";
import { config } from "./envs";
import { Appointment } from "../entities/appointmentEntities";

export const AppDataSource = new DataSource({
    type: "postgres",
    host: config.DB_HOST,
    port: config.DB_PORT,
    username: config.DB_USERNAME,
    password: config.DB_PASSWORD,
    database: config.DB_NAME,
    synchronize: config.DB_SYNC,
    logging: config.DB_LOGG,
    dropSchema: config.DB_DROPSCHEMA,
    entities: [User, Credential, Appointment],
});
