import stayles from "./Turno.module.css";

const Turno = ({ id, date, time, status }) => {
    return (
        <div className={stayles.container}>
            <h3 className={stayles.title3}>Turno: {id}</h3>
            <div className={stayles.info}>
                <h4 className={stayles.valores}>Dia: {date}</h4>
                <h4 className={stayles.valores}>Hora: {time}</h4>
            </div>
            <div>
                <h4 className={stayles.valores}>
                    Estado: <div className={stayles.edo}>{status}</div>
                </h4>
            </div>
        </div>
    );
};

export default Turno;
