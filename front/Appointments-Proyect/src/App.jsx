import Home from "./views/Home";
import MisTurnos from "./views/MisTurnos/MisTurnos";
import Register from "./views/Register/Register";
import Login from "./views/Login/Login";
import ToDo from "./components/ToDo/ToDo";
import NavBar from "./components/Navbar/Navbar";
import { Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";

function App() {
    const [user, setUser] = useState(false);

    useEffect(() => {
        const userJson = localStorage.getItem("user");
        const user = JSON.parse(userJson);
        if (user) setUser(user.id);
    }, [user]);

    return (
        <>
            <NavBar />
            <Routes>
                <Route path="" element={<Home />}></Route>
                <Route path="/quehacer" element={<ToDo />}></Route>
                <Route path="/registro" element={<Register />}></Route>
                <Route path="/iniciarsesion" element={<Login />}></Route>
                <Route path="/misturnos" element={<MisTurnos userId={user} />}></Route>
            </Routes>
        </>
    );
}

export default App;
