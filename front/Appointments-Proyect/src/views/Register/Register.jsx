import styles from "./Register.module.css";
import { registerValidateForms } from "../../helpers/validatesForms";
import { useFormik } from "formik";
import axios from "axios";
import Swal from "sweetalert2";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
    const navigate = useNavigate();

    const formik = useFormik({
        initialValues: {
            name: "",
            email: "",
            birthday: "",
            nDni: "",
            username: "",
            password: "",
            password2: "",
        },
        initialErrors: {
            name: "Se requiere un Nombre",
            email: "Se requiere un email",
            birthday: "Se requiere fecha de nacimiento",
            nDni: "Se requiere numero de Dni",
            username: "Se requiere un nombre de usuario",
            password: "Se requiere una contraseña",
            password2: "Se requiere repetir contraseña",
        },
        validate: registerValidateForms,
        onSubmit: (values) => {
            axios
                .post("http://localhost:3000/users/register", values)
                .then((res) => {
                    if (res.status === 201) {
                        Swal.fire({
                            icon: "success",
                            title: "Usuario registrado correctamente",
                        });
                    }
                })
                .then(() => {
                    navigate("/iniciarsesion");
                })
                .catch((err) => {
                    if (err.response.data.error.includes("email")) {
                        Swal.fire({
                            icon: "error",
                            title: `Ya existe un usuario con email: ${formik.values.email}`,
                        });
                    } else if (err.response.data.error.includes("nombre")) {
                        Swal.fire({
                            icon: "error",
                            title: `Ya existe el nombre de usuario: ${formik.values.username}`,
                        });
                    } else if (err.response.data.error.includes("nDni")) {
                        Swal.fire({
                            icon: "error",
                            title: `Ya existe el usuario Dni: ${formik.values.nDni}`,
                        });
                    }
                });
        },
    });

    return (
        <div className={styles.container}>
            <form className={styles.formulario} onSubmit={formik.handleSubmit}>
                <h1 className={styles.title1}>Registro</h1>
                <div>
                    <label>Nombre:</label>
                    <input
                        type="text"
                        name="name"
                        value={formik.values.name}
                        onBlur={formik.handleBlur}
                        placeholder="Nombre"
                        onChange={formik.handleChange}
                    />
                    {formik.errors.name && <p className={styles.errorText}>{formik.errors.name}</p>}
                </div>

                <div>
                    <label>Email:</label>
                    <input
                        type="text"
                        name="email"
                        value={formik.values.email}
                        onBlur={formik.handleBlur}
                        placeholder="nombre@correo.com"
                        onChange={formik.handleChange}
                    />
                    {formik.errors.email && <p className={styles.errorText}>{formik.errors.email}</p>}
                </div>

                <div>
                    <label>Fecha de Nacimiento:</label>
                    <input
                        type="Date"
                        name="birthday"
                        value={formik.values.birthday}
                        onBlur={formik.handleBlur}
                        onChange={formik.handleChange}
                    ></input>
                    {formik.errors.birthday && <p className={styles.errorText}>{formik.errors.birthday}</p>}
                </div>

                <div>
                    <label>Dni:</label>
                    <input
                        type="text"
                        name="nDni"
                        value={formik.values.nDni}
                        onBlur={formik.handleBlur}
                        placeholder="12345678"
                        onChange={formik.handleChange}
                    ></input>
                    {formik.errors.nDni && <p className={styles.errorText}>{formik.errors.nDni}</p>}
                </div>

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

                <div>
                    <label>Repetir Contraseña:</label>
                    <input
                        type="password"
                        name="password2"
                        value={formik.values.password2}
                        onBlur={formik.handleBlur}
                        placeholder="******"
                        onChange={formik.handleChange}
                    ></input>
                    {formik.errors.password2 && <p className={styles.errorText}>{formik.errors.password2}</p>}
                </div>

                <button
                    className={styles.button}
                    type="submit"
                    disabled={
                        Object.keys(formik.errors).length > 0 ||
                        !formik.values.name ||
                        !formik.values.email ||
                        !formik.values.birthday ||
                        !formik.values.nDni ||
                        !formik.values.username ||
                        !formik.values.password
                    }
                >
                    Enviar
                </button>
                <h3 className={styles.title3}>
                    Ya tienes cuenta?{" "}
                    {
                        <Link className={styles.link} to="/iniciarsesion">
                            Inicia Sesion
                        </Link>
                    }
                </h3>
            </form>
        </div>
    );
};

export default Register;
