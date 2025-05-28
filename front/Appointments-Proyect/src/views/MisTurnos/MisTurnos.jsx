import Turno from "../../components/Turno/Turno";
import { useState, useEffect } from "react";
import styles from "./MisTurnos.module.css";
import axios from "axios";
import TurnosForm from "../../components/TurnosForm/TurnosForm";

function MisTurnos({ userId }) {
    const [apointmentsList, setappointmetsList] = useState([]);

    useEffect(() => {
        axios
            .get(`http://localhost:3000/users/${userId}`)
            .then(({ data }) => {
                console.log(data);
                setappointmetsList(data.data.appointments);
            })
            .catch((err) => console.log(err));
    }, [userId]);

    return (
        <div className={styles.containerTotal}>
            <TurnosForm />
            <div className={styles.contend}>
                <h2 className={styles.titles2}>Turnos</h2>
                <h3 className={styles.titles3}>Lista de turnos agendados</h3>
                <div className={styles.container}>
                    {apointmentsList.length > 0 ? (
                        apointmentsList.map((turno) => (
                            <Turno key={turno.id} id={turno.id} date={turno.date} time={turno.time} status={turno.status} />
                        ))
                    ) : (
                        <h4>No hay turnos agendados</h4>
                    )}
                </div>
            </div>
        </div>
    );
}

export default MisTurnos;
