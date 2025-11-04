import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Datos() {
    const [datos, setDatos] = useState(null);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const fetchDatos = async () => {
            try {
                const res = await fetch("https://localhost:7259/api/account/datos-secreto", {
                    credentials: "include", // necesario para enviar la cookie HttpOnly
                });

                if (res.ok) {
                    const data = await res.json();
                    setDatos(data);
                    setError("");
                } else {
                    setError("No autorizado o cookie faltante");
                    setDatos(null);
                    navigate("/"); // redirige al login si no hay sesión
                }
            } catch (err) {
                setError("Error de conexion");
                setDatos(null);
            }
        };

        fetchDatos();
    }, [navigate]);

    const handleLogout = async () => {
        try {
            const res = await fetch("https://localhost:7259/api/account/logout", {
                method: "POST",
                credentials: "include",
            });

            if (res.ok) {
                navigate("/"); // redirige al login
            } else {
                console.error("Error cerrando sesión");
            }
        } catch (err) {
            console.error("Error de conexión al cerrar sesión:", err);
        }
    };

    return (
        <div>
            <h2>Datos del Backend</h2>
            {datos && (
                <pre>{JSON.stringify(datos, null, 2)}</pre>
            )}
            {error && <p style={{ color: "red" }}>{error}</p>}
            <button onClick={handleLogout}>Cerrar Sesion</button>
        </div>
    );
}

export default Datos;
