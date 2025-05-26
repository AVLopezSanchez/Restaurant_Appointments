import server from "./server";
import "reflect-metadata";
import { AppDataSource } from "./config/data-source";
import { error } from "console";
import { config } from "./config/envs";

AppDataSource.initialize()
    .then(() => {
        console.log("Coneccion a la base de datos realizada con exito");
        server.listen(config.PORT, () => {
            console.log(`El servidor se escucha en el puerto ${config.PORT}`);
        });
    })
    .catch(error);
