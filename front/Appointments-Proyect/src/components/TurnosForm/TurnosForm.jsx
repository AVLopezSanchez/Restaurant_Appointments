import { useFormik } from "formik";
import { validateAppointments } from "../../helpers/validateAppointments";
import Swal from "sweetalert2";
import axios from "axios";
import styles from "./TurnosForm.module.css";
import { useAuth } from "../../AuthContext";

const TurnosForm = () => {
    const { user, fetchUserAppointments } = useAuth();

    const formik = useFormik({
        initialValues: {
            date: "",
            time: "",
        },
        initialErrors: {
            date: "Se requiera fecha para el turno",
            time: "Se requiere hora para el turno",
        },
        validate: validateAppointments,
        onSubmit: async (values, { resetForm }) => {
            try {
                const response = await axios.post("http://localhost:3000/appointment/schedule", {
                    ...values,
                    userId: user.id,
                });

                if (response.status === 201) {
                    await fetchUserAppointments(user.id);

                    Swal.fire({
                        icon: "success",
                        title: "Turno Agendado",
                        text: "Tu turno ha sido agendado correctamente",
                    });

                    resetForm();
                }
            } catch (err) {
                console.error(err);
                if (err.response.data.error.includes("ya existe")) {
                    Swal.fire({
                        icon: "error",
                        title: `La cita con ${values.date} y time ${values.time} ya existe`,
                    });
                } else
                    Swal.fire({
                        icon: "error",
                        title: "Error",
                        text: err.response?.data?.message || "Error al agendar el turno",
                    });
            }
        },
    });

    return (
        <div className={styles.containerTurnos}>
            <form className={styles.formulario} onSubmit={formik.handleSubmit}>
                <h1 className={styles.title1}>Agenda tus turnos</h1>
                <div>
                    <label>Elige la fecha:</label>
                    <input type="Date" name="date" value={formik.values.date} onBlur={formik.handleBlur} onChange={formik.handleChange}></input>
                    {formik.touched.date && formik.errors.date && <p className={styles.errorText}>{formik.errors.date}</p>}
                </div>
                <div>
                    <label>Elige la hora</label>
                    <input type="time" name="time" value={formik.values.time} onBlur={formik.handleBlur} onChange={formik.handleChange}></input>
                    {formik.touched.time && formik.errors.time && <p className={styles.errorText}>{formik.errors.time}</p>}
                </div>
                <button
                    className={styles.button}
                    type="submit"
                    disabled={Object.keys(formik.errors).length > 0 || !formik.values.date || !formik.values.time}
                >
                    Enviar
                </button>
            </form>
        </div>
    );
};

export default TurnosForm;
