import { useFormik } from "formik";
import { validateAppointments } from "../../helpers/validateAppointments";
import Swal from "sweetalert2";
import axios from "axios";
import styles from "./TurnosForm.module.css";

const TurnosForm = () => {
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
        onSubmit: (values) => {
            axios
                .post("http://localhost:3000/appointment/schedule", values)
                .then((res) => {
                    if (res.status === 200) {
                        Swal.fire({
                            icon: "success",
                            title: "Tuno Agendado",
                        });
                    }
                })
                .catch((err) => {
                    console.log(err);
                });
        },
    });

    return (
        <div className={styles.containerTurnos}>
            <form className={styles.formulario} onSubmit={formik.handleSubmit}>
                <h2>Agenda tus turnos</h2>
                <div>
                    <label>Elige la fecha:</label>
                    <input type="Date" name="date" value={formik.values.date} onBlur={formik.handleBlur} onChange={formik.handleChange}></input>
                    {formik.errors.date && <p className={styles.errorText}>{formik.errors.date}</p>}
                </div>
                <div>
                    <label>Elige la hora</label>
                    <input type="Date" name="date" value={formik.values.time} onBlur={formik.handleBlur} onChange={formik.handleChange}></input>
                    {formik.errors.time && <p className={styles.errorText}>{formik.errors.time}</p>}
                </div>
            </form>
        </div>
    );
};

export default TurnosForm;
