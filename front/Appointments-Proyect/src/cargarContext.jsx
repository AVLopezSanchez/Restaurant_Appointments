// import { createContext, useContext, useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//     const [user, setUser] = useState(null);
//     const [appointments, setAppointments] = useState([]);
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState(null);
//     const navigate = useNavigate();

//     useEffect(() => {
//         const storedUser = localStorage.getItem("user");
//         if (storedUser) {
//             setUser(JSON.parse(storedUser));

//             const storedAppointments = localStorage.getItem("appointments");
//             if (storedAppointments) {
//                 setAppointments(JSON.parse(storedAppointments));
//             }
//         }
//     }, []);

//     const login = async (userData) => {
//         try {
//             setUser(userData);
//             localStorage.setItem("user", JSON.stringify(userData));
//             await fetchUserAppointments(userData.id);
//         } catch (err) {
//             console.error("Login error:", err);
//         }
//     };

//     const logout = () => {
//         setUser(null);
//         setAppointments([]);
//         localStorage.removeItem("user");
//         localStorage.removeItem("appointments");
//         navigate("");
//     };

//     const fetchUserAppointments = async (userId) => {
//         if (!userId) return;

//         setLoading(true);
//         setError(null);
//         try {
//             const { data } = await axios.get(`http://localhost:3000/users/${userId}`);
//             setAppointments(data);
//             localStorage.setItem("appointments", JSON.stringify(data));
//         } catch (err) {
//             console.error("Error fetching appointments:", err);
//             setError("Error al cargar los turnos");
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <AuthContext.Provider
//             value={{
//                 user,
//                 login,
//                 logout,
//                 appointments,
//                 loading,
//                 error,
//                 fetchUserAppointments,
//             }}
//         >
//             {children}
//         </AuthContext.Provider>
//     );
// };

// export const useAuth = () => useContext(AuthContext);
