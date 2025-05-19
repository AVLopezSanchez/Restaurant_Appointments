import { DataSource } from "typeorm";

export const AppDataSource = new DataSource({
    type: "postgres",
    host: "localhost",
    port: 5432,
    username: "postgres",
    password: "4517797isv",
    database: "appointments_proyect",
    synchronize: true,
    logging: false,
    entities: [],
    subscribers: [],
    migrations: [],
});
