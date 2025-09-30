// We need imports
import { createContext, useContext, useState } from "react";

// Create section of memeory to remenber if we're logged in
const AuthContext = createContext();

export function AuthProvider({children}){
    // Variable to hold whether authenticated
    const[isAuthenticated, setIsAuthenticated] = useState(false);

    // Create methods to handle auth functions
    const login = () => setIsAuthenticated(true);
    const logout = () => setIsAuthenticated(false);

    return(
        /* Providing information from context file to rest of app*/
        <AuthContext.Provider value = {{ isAuthenticated, login, logout }}>
            {/* display children*/}
            {children}
        </AuthContext.Provider>
    )
};

export const useAuth = () => useContext(AuthContext);