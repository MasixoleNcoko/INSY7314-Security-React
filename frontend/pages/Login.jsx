import { use } from "react"
// Call in AuthContext for LOGIN Method
import { useAuth } from "../context/AuthContext.jsx"
// Call in Navigate to redirect user
import { Navigate, useNavigate } from "react-router-dom";

// Every page needs to return default function, so it'll be called elsewhere
export default function Login(){
    // Call login
    const {login} = useAuth();
    // Set up Nav
    const navigate = useNavigate();

    // Method to handle login
    const handleLogin = () => {
        login();
        navigate('/dashboard');
    }

    return(
        <div>
        <h1>Login Page</h1>
        <button onClick={handleLogin}>Login</button>
        </div>
    )
};