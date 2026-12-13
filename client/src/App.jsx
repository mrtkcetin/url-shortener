import { useState } from "react";

import AuthForm from "./components/AuthForm.jsx";
import Dashboard from "./components/Dashboard.jsx";

export default function App() {

    const [token, setToken] = useState(localStorage.getItem("token"));
    
    function handleLogin(newToken) {
        localStorage.setItem("token", newToken);
        setToken(newToken);
    }
    
    function handleLogout() {
        localStorage.removeItem("token");
        localStorage.removeItem("username");
        setToken(null);
    }

    return (
        <>
            {token ? <Dashboard onLogout={handleLogout} /> : <AuthForm onLogin={handleLogin} />}
        </>
    )
};