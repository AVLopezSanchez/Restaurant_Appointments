import styles from "./Navbar.module.css";
import { Link } from "react-router-dom";
import { useAuth } from "../../AuthContext";

const NavBar = () => {
    const { user, logout } = useAuth();

    const handleLogout = () => {
        logout();
    };

    return (
        <div className={styles.header}>
            <img className={styles.image} src="../../../SoGood.png"></img>
            <nav className={styles.bar}>
                <Link className={styles.enlaces} to="/">
                    Inicio
                </Link>
                <Link className={styles.enlaces} to="/quehacer">
                    ¿Como Empezar?
                </Link>
                {!user ? (
                    <Link className={styles.enlaces} to="/iniciarsesion">
                        Iniciar Sesión
                    </Link>
                ) : null}
                {!user ? (
                    <Link className={styles.enlaces} to="/registro">
                        Registro
                    </Link>
                ) : null}
                {user ? (
                    <Link className={styles.enlaces} to="/misturnos">
                        Mis Turnos
                    </Link>
                ) : null}
                {user ? (
                    <Link className={styles.enlaces} to="/agregarturnos">
                        +Turnos
                    </Link>
                ) : null}
                {user ? (
                    <Link onClick={handleLogout} className={styles.enlaces} to="">
                        Cerrar Secion{" "}
                    </Link>
                ) : null}
            </nav>
        </div>
    );
};

export default NavBar;
