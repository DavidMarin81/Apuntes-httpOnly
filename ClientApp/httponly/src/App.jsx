import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Usuario from "./Pages/Usuario";
import Master from "./Pages/Master";
import Login from "./Pages/Login";
import Datos from "./Pages/Datos";

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/usuario" element={<Usuario />} />
                <Route path="/master" element={<Master />} />
                <Route path="/datos" element={<Datos />} />
            </Routes>
        </Router>
    );
}

export default App;
