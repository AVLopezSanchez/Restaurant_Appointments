import MisTurnos from "./MisTurnos/MisTurnos";
import NavBar from "../components/Navbar/Navbar";
import Register from "./Register/Register";
import Login from "./Login/Login";

const Home = () => {
    return (
        <div>
            <NavBar />
            {/* <MisTurnos /> */}
            {/* <Register /> */}
            <Login />
        </div>
    );
};

export default Home;
