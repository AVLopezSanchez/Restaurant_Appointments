import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [authState, setAuthState] = useState({
        user: null,
        appointments: [],
        loading: false,
        error: null,
        initialized: false,
    });

    const navigate = useNavigate();

    useEffect(() => {
        const initializeAuth = async () => {
            const storedUser = localStorage.getItem("user");
            if (storedUser) {
                const user = JSON.parse(storedUser);
                setAuthState((prev) => ({ ...prev, user, loading: true }));

                try {
                    const { data } = await axios.get(`http://localhost:3000/users/${user.id}`);
                    setAuthState((prev) => ({
                        ...prev,
                        appointments: data.data.appointments || [],
                        loading: false,
                        initialized: true,
                    }));
                    localStorage.setItem("appointments", JSON.stringify(data.data.appointments || []));
                } catch (err) {
                    console.log(err);
                }
            } else {
                setAuthState((prev) => ({ ...prev, initialized: true }));
            }
        };

        initializeAuth();
    }, []);

    const login = async (userData) => {
        try {
            localStorage.setItem("user", JSON.stringify(userData));
            const { data } = await axios.get(`http://localhost:3000/users/${userData.id}`);

            setAuthState({
                user: userData,
                appointments: data.data.appointments || [],
                loading: false,
                error: null,
                initialized: true,
            });

            localStorage.setItem("appointments", JSON.stringify(data.data?.appointments || []));
        } catch (err) {
            setAuthState((prev) => ({
                ...prev,
                error: "Error al cargar los turnos",
                loading: false,
            }));
            throw err;
        }
    };

    const logout = () => {
        setAuthState({
            user: null,
            appointments: [],
            loading: false,
            error: null,
            initialized: true,
        });
        localStorage.removeItem("user");
        localStorage.removeItem("appointments");
        navigate("/");
    };

    const fetchUserAppointments = async (userId) => {
        if (!userId) return;

        setAuthState((prev) => ({ ...prev, loading: true, error: null }));
        try {
            const { data } = await axios.get(`http://localhost:3000/users/${userId}`);
            const appointments = data.data?.appointments || [];
            setAuthState((prev) => ({
                ...prev,
                appointments,
                loading: false,
            }));
            localStorage.setItem("appointments", JSON.stringify(appointments));
            return appointments;
        } catch (err) {
            setAuthState((prev) => ({
                ...prev,
                error: "Error al cargar los turnos",
                loading: false,
            }));
            throw err;
        }
    };

    return (
        <AuthContext.Provider
            value={{
                ...authState,
                login,
                logout,
                fetchUserAppointments,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth debe usarse dentro de un AuthProvider");
    }
    return context;
};
