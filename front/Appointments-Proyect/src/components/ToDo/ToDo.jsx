import styles from "./ToDo.module.css";

const ToDo = () => {
    return (
        <div className={styles.container}>
            <div>
                <h1 className={styles.title1}>Pasos a Seguir</h1>
            </div>
            <div className={styles.info}>
                <p className={styles.parraff}>
                    1. Registrarse en la página: Si eres nuevo usuario debes crear una cuenta. Para ello ve a Registro. Allí, deberas completar tus
                    datos personales y crear un usuario y contraseña.
                    <br />
                    <br />
                    2. Iniciar sesión: Una vez registrado, puedes ingresar a la página usando tu usuario y contraseña en la opción de "Iniciar
                    sesión". Esto te permitirá acceder a la funcion para gestionar tus turnos.
                    <br />
                    <br />
                    3. Agendar sus turnos: Después de iniciar sesión ve a la sección de "Mis Turnos". Allí, encontraras un formulario donde podras
                    seleccionar los días y las horas de inicio de cada turno que deseas trabajar. Si necesitas cancelar un turno presiona el boton de
                    Estado. Tenga en cuenta que esta ultima accion no se puede revertir.
                </p>
            </div>
        </div>
    );
};

export default ToDo;
