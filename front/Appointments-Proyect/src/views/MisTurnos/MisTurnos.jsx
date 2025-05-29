import Turno from "../../components/Turno/Turno";
import { useEffect, useState } from "react";
import styles from "./MisTurnos.module.css";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../AuthContext";
import SinTurnos from "../../components/SinTurnos";

function MisTurnos() {
    const { user, appointments = [], loading, fetchUserAppointments } = useAuth();
    const navigate = useNavigate();
    const [hasFetched, setHasFetched] = useState(false);

    useEffect(() => {
        if (!user) {
            navigate("/");
        } else if (!loading && !hasFetched && appointments.length === 0) {
            fetchUserAppointments(user.id);
            setHasFetched(true);
        }
    }, [user, navigate, fetchUserAppointments, appointments, loading, hasFetched]);

    if (loading) {
        return (
            <div className={styles.containerTotal}>
                <div className={styles.loader}>Cargando turnos...</div>
            </div>
        );
    }

    return (
        <div className={styles.containerTotal}>
            <div className={styles.contend}>
                <h2 className={styles.titles2}>Turnos</h2>
                <h3 className={styles.titles3}>Lista de turnos agendados</h3>
                <div className={styles.container}>
                    {appointments && appointments.length > 0 ? (
                        appointments.map((turno) => <Turno key={turno.id} id={turno.id} date={turno.date} time={turno.time} status={turno.status} />)
                    ) : (
                        <SinTurnos />
                    )}
                </div>
            </div>
        </div>
    );
}

export default MisTurnos;
