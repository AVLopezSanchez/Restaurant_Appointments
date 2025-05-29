import stayles from "./Turno.module.css";
import { useAuth } from "../../AuthContext";
import Swal from "sweetalert2";
import axios from "axios";

const Turno = ({ id, date, time, status }) => {
    const { fetchUserAppointments, user } = useAuth();

    const handleCancel = async () => {
        try {
            const result = await Swal.fire({
                title: "¿Estás seguro?",
                text: "¡No podrás revertir esta acción!",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#3085d6",
                cancelButtonColor: "#d33",
                confirmButtonText: "Sí, cancelar",
                cancelButtonText: "No, mantener",
            });

            if (result.isConfirmed) {
                const response = await axios.put(`http://localhost:3000/appointment/cancel/${id}`);

                if (response.status === 200) {
                    await fetchUserAppointments(user.id);
                    Swal.fire("¡Cancelado!", "Tu turno ha sido cancelado.", "success");
                }
            }
        } catch (error) {
            console.error("Error cancelando turno:", error);
            Swal.fire("Error", "No se pudo cancelar el turno", "error");
        }
    };

    return (
        <div className={stayles.container}>
            <h3 className={stayles.title3}>Turno: {id}</h3>
            <div className={stayles.info}>
                <h4 className={stayles.valores}>Dia: {date}</h4>
                <h4 className={stayles.valores}>Hora: {time}</h4>
            </div>
            <div className={stayles.status}>
                <h4 className={stayles.valores}>
                    Estado: {status === "active" ? <div className={stayles.activo}>{status}</div> : <div className={stayles.cancelado}>{status}</div>}
                </h4>
                <button onClick={handleCancel} className={stayles.boton} type="submit" disabled={status === "canselled"}>
                    Cancelar
                </button>
            </div>
        </div>
    );
};

export default Turno;
