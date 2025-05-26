import Turno from "../../components/Turno/Turno";
import myAppointments from "../../helpers/myAppointments";
import { useState } from "react";
import styles from "./MisTurnos.module.css";

function MisTurnos() {
    const [apointmentsList, setappointmetsList] = useState(myAppointments);
    return (
        <div className={styles.contend}>
            <h2 className={styles.titles}>Turnos</h2>
            <h3 className={styles.titles}>Lista de turnos agendados</h3>
            <div className={styles.container}>
                {apointmentsList.length > 0 ? (
                    apointmentsList.map((turno) => <Turno key={turno.id} id={turno.id} date={turno.date} time={turno.time} status={turno.status} />)
                ) : (
                    <h4>No hay turnos agendados</h4>
                )}
            </div>
        </div>
    );
}

export default MisTurnos;
