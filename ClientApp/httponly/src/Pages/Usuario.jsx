import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Usuario() {
    const navigate = useNavigate();

    useEffect(() => {
        const checkSession = async () => {
            const res = await fetch("/api/account/checksession", {
                credentials: "include"
            });

            if (!res.ok) {
                navigate("/"); // no hay sesión
                return;
            }

            const data = await res.json();

            if (data.role !== "usuario") { // para Usuario.jsx
                navigate("/"); // rol incorrecto → redirigir al login
            }
        };

        checkSession();
    }, []);

    return (
        <div>
            <h1>Pagina de Usuario</h1>
            <p>Bienvenido, usuario.</p>
        </div>
    );
}

export default Usuario;
