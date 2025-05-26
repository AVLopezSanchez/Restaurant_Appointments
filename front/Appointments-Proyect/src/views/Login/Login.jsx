import { useState } from "react";
import styles from "../Register/Register.module.css";

const Login = () => {
    const [loginData, setLoginData] = useState({
        username: "",
        password: "",
    });

    return (
        <div className={styles.container}>
            <form>
                <div>
                    <label>Nombre se Usuario:</label>
                    <input type="text" name="username" value={loginData.username} />
                </div>

                <div>
                    <label>Contraseña</label>
                    <input type="password" name="password" value={loginData.password} />
                </div>

                <button>Enviar</button>
            </form>
        </div>
    );
};

export default Login;
