import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const checkLogin = async () => {
        try {
            const res = await fetch("/api/account/login", {
                method: "POST",
                credentials: "include",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password })
            });

            if (res.ok) {
                const data = await res.json();
                console.log("Login correcto:", data);
                setMessage("Login correcto");

                // Redirigir según rol
                if (data.role === "usuario") {
                    navigate("/usuario");
                } else if (data.role === "master") {
                    navigate("/master");
                }

            } else {
                console.log("Login fallido");
                setMessage("Login fallido ❌");
            }
        } catch (err) {
            console.error("Error conectando con backend:", err);
            setMessage("Error de conexión");
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Login</h2>
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    checkLogin();
                }}
            >
                <input
                    type="text"
                    placeholder="Introduce tu nombre"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    autoComplete="username"
                />
                <br />
                <input
                    type="password"
                    placeholder="Introduce tu password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                />
                <br />
                <button type="submit">Comprobar Backend</button>
            </form>

            {message && <p>{message}</p>}
        </div>
    );
}

export default Login;
