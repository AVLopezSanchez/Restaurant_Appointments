import { useState } from "react";
import styles from "./Register.module.css";
import { validateRegister } from "../../helpers/validatesForms";

const Register = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        birthday: "",
        nDni: "",
        username: "",
        password: "",
    });

    const [errors, setErrors] = useState({
        name: "",
        email: "",
        birthday: "",
        nDni: "",
        username: "",
        password: "",
    });

    const handleImputChange = (event) => {
        const { name, value } = event.target;

        setFormData({
            ...formData,
            [name]: value,
        });

        if (value.length >= 5) setErrors(validateRegister(formData));
    };

    const handleOnSumit = (event) => {
        event.preventDefault();
        alert("Datos enviados");
    };

    return (
        <div className={styles.container}>
            <form onSubmit={handleOnSumit}>
                <div>
                    <label>Nombre:</label>
                    <input type="text" name="name" value={formData.name} placeholder="Nombre" onChange={handleImputChange} />
                    {errors.name && <p className={styles.errorText}>{errors.name}</p>}
                </div>

                <div>
                    <label>Email:</label>
                    <input type="text" name="email" value={formData.email} placeholder="nombre@correo.com" onChange={handleImputChange} />
                    {errors.email && <p className={styles.errorText}>{errors.email}</p>}
                </div>

                <div>
                    <label>Fecha de Nacimiento:</label>
                    <input type="Date" name="birthday" value={formData.birthday} onChange={handleImputChange}></input>
                </div>

                <div>
                    <label>Dni:</label>
                    <input type="number" name="nDni" value={formData.nDni} placeholder="12345678" onChange={handleImputChange}></input>
                    {errors.nDni && <p className={styles.errorText}>{errors.nDni}</p>}
                </div>

                <div>
                    <label>Nombre de Usuario</label>
                    <input type="text" name="username" value={formData.username} placeholder="nombre123+*" onChange={handleImputChange}></input>
                    {errors.username && <p className={styles.errorText}>{errors.username}</p>}
                </div>

                <div>
                    <label>Contraseña:</label>
                    <input type="password" name="password" value={formData.password} placeholder="******" onChange={handleImputChange}></input>
                    {errors.password && <p className={styles.errorText}>{errors.password}</p>}
                </div>

                <button>Enviar</button>
            </form>
        </div>
    );
};

export default Register;
