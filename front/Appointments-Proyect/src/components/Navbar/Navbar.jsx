import styles from "./Navbar.module.css";

const NavBar = () => {
    return (
        <div className={styles.header}>
            <img src="../../../SoGood.png"></img>
            <nav className={styles.bar}>
                <span>Inicio</span>
                <span>¿Como Empezar?</span>
                <span>Registro</span>
                <span>Iniciar Sesión</span>
            </nav>
        </div>
    );
};

export default NavBar;
