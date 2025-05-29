import Home from "./views/Home";
import MisTurnos from "./views/MisTurnos/MisTurnos";
import Register from "./views/Register/Register";
import Login from "./views/Login/Login";
import ToDo from "./components/ToDo/ToDo";
import NavBar from "./components/Navbar/Navbar";
import { Routes, Route, Navigate } from "react-router-dom";
import TurnosForm from "./components/TurnosForm/TurnosForm";
import { useAuth } from "./AuthContext";

function App() {
    const { user } = useAuth();

    return (
        <>
            <NavBar />
            <Routes>
                <Route path="/" element={<Home />}></Route>
                <Route path="/quehacer" element={<ToDo />}></Route>
                <Route path="/registro" element={!user ? <Register /> : <Navigate to="/misturnos" />}></Route>
                <Route path="/iniciarsesion" element={!user ? <Login /> : <Navigate to="/misturnos" />}></Route>
                <Route path="/misturnos" element={user ? <MisTurnos /> : <Navigate to="/iniciarsesion" />}></Route>
                <Route path="/agregarturnos" element={user ? <TurnosForm /> : <Navigate to="/iniciarsesion" />}></Route>
                <Route path="*" element={<Navigate to="/" />}></Route>
            </Routes>
        </>
    );
}

export default App;
