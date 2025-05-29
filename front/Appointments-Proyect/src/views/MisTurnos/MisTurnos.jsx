import Turno from "../../components/Turno/Turno";
import { useEffect } from "react";
import styles from "./MisTurnos.module.css";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../AuthContext";

function MisTurnos() {
    const { user, appointments, loading, error, fetchUserAppointments } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate("/");
        } else {
            if (appointments.length === 0) {
                fetchUserAppointments(user.id);
            }
        }
    }, [user, navigate, fetchUserAppointments, appointments.length]);

    if (loading) return <div className={styles.containerTotal}>Cargando...</div>;
    if (error) return <div className={styles.containerTotal}>{error}</div>;

    return (
        <div className={styles.containerTotal}>
            <div className={styles.contend}>
                <h2 className={styles.titles2}>Turnos</h2>
                <h3 className={styles.titles3}>Lista de turnos agendados</h3>
                <div className={styles.container}>
                    {appointments.length > 0 ? (
                        appointments.map((turno) => <Turno key={turno.id} id={turno.id} date={turno.date} time={turno.time} status={turno.status} />)
                    ) : (
                        <h4>No hay turnos agendados</h4>
                    )}
                </div>
            </div>
        </div>
    );
}

export default MisTurnos;
