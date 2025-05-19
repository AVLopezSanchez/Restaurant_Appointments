import server from "./server";
import { PORT } from "./config/envs";
import "reflect-metadata";
import { AppDataSource } from "./config/data-source";

AppDataSource.initialize().then((res) => {
    console.log("Coneccion a la base de datos realizada con exito");
    server.listen(PORT, () => {
        console.log(`El servidor se escucha en el puerto ${PORT}`);
    });
});
