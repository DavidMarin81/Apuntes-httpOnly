import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Master() {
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

            if (data.role !== "master") { // para Usuario.jsx
                navigate("/"); // rol incorrecto → redirigir al login
            }
        };

        checkSession();
    }, []);

    return (
        <div>
            <h1>Pagina de Master</h1>
            <p>Bienvenido, master.</p>
        </div>
    );
}

export default Master;
