import { loginValidateForms } from "../../helpers/validatesForms";
import { useFormik } from "formik";
import styles from "../Register/Register.module.css";
import axios from "axios";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const navigate = useNavigate();
    const formik = useFormik({
        initialValues: {
            username: "",
            password: "",
        },
        initialErrors: {
            username: "Se requiere un nombre de usuario",
            password: "Se requiere una contraseña",
        },
        validate: loginValidateForms,
        onSubmit: (values) => {
            axios
                .post("http://localhost:3000/users/login", values)
                .then((res) => {
                    if (res.status === 200) {
                        localStorage.setItem("user", JSON.stringify(res.data.user));
                        Swal.fire({
                            icon: "success",
                            title: "Usuario inicio secion correctamente",
                        }).then(() => {
                            navigate("/misturnos");
                        });
                    }
                })
                .catch((err) => {
                    if (err.response.data.error.includes("no fue encontrado")) {
                        Swal.fire({
                            icon: "error",
                            title: `El nombre de usuario: ${formik.values.username} no existe`,
                        });
                    } else if (err.response.data.error.includes("invalida")) {
                        Swal.fire({
                            icon: "error",
                            title: `Contraseña Invalida`,
                        });
                    }
                });
        },
    });

    return (
        <div className={styles.container}>
            <form className={styles.formulario} onSubmit={formik.handleSubmit}>
                <h1>Iniciar Sesión</h1>
                <div>
                    <label>Nombre de Usuario</label>
                    <input
                        type="text"
                        name="username"
                        value={formik.values.username}
                        onBlur={formik.handleBlur}
                        placeholder="nombre123"
                        onChange={formik.handleChange}
                    ></input>
                    {formik.errors.username && <p className={styles.errorText}>{formik.errors.username}</p>}
                </div>

                <div>
                    <label>Contraseña:</label>
                    <input
                        type="password"
                        name="password"
                        value={formik.values.password}
                        onBlur={formik.handleBlur}
                        placeholder="******"
                        onChange={formik.handleChange}
                    ></input>
                    {formik.errors.password && <p className={styles.errorText}>{formik.errors.password}</p>}
                </div>

                <button type="submit" disabled={Object.keys(formik.errors).length > 0 || !formik.values.username || !formik.values.password}>
                    Enviar
                </button>
            </form>
        </div>
    );
};

export default Login;
