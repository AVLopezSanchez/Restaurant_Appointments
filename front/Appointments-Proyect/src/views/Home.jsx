import styles from "./Home.module.css";

const Home = () => {
    return (
        <div>
            (
            <div className={styles.container}>
                <div>
                    <h1 className={styles.title1}>Bienvenidos a SoGood Restaurant</h1>
                    <h3 className={styles.title3}>El lugar para agendar tus turnos de trabajo de manera eficiente</h3>
                </div>
                <div className={styles.info}>
                    <p className={styles.parraff}>
                        Bienvenido a nuestro sistema de gestión de turnos, diseñado para facilitar la organización del personal en SoGood Restaurant.
                        Cada trabajador puede iniciar sesión de manera sencilla y agendar sus turnos para la semana siguiente, asegurando una
                        planificación eficiente y sin complicaciones. Nuestro objetivo es optimizar la distribución del personal, permitiendo que
                        todos tengan control sobre sus horarios. Con esta plataforma, la administración y los empleados trabajan en armonía para
                        mantener un servicio de calidad. ¡Empieza a gestionar tus turnos y disfruta de una experiencia más organizada!
                    </p>
                    <div>
                        <img className={styles.image} src="../../../SoGoodgrande .png"></img>
                    </div>
                </div>
            </div>
            )
        </div>
    );
};

export default Home;
