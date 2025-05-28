import styles from "./Navbar.module.css";
import { Link, useLocation } from "react-router-dom";

const NavBar = () => {
    const location = useLocation();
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
                {location.pathname === "/misturnos" ? null : (
                    <Link className={styles.enlaces} to="/iniciarsesion">
                        Iniciar Sesión
                    </Link>
                )}
                {location.pathname === "/misturnos" ? null : (
                    <Link className={styles.enlaces} to="/registro">
                        Registro
                    </Link>
                )}
                {location.pathname === "/misturnos" ? (
                    <Link className={styles.enlaces} to="/misturnos">
                        Mis Turnos
                    </Link>
                ) : null}
                {location.pathname === "/misturnos" ? (
                    <Link className={styles.enlaces} to="">
                        Cerrar Secion{" "}
                    </Link>
                ) : null}
            </nav>
        </div>
    );
};

export default NavBar;
