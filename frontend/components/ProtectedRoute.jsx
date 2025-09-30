// Allow us to send user to different pages
import {Navigate} from 'react-router-dom'
// Import Auth context file
import { useAuth } from '../context/AuthContext.jsx'

export default function ProtectedRoute({children}){
    // Get whether user is authenticated from AuthContext
    const {isAuthenticated} = useAuth();

    // If user is not Authenticated
    if (!isAuthenticated){
        // Navigate to login page
        return <Navigate to = "/login" replace/>
    }
    // Let them have access
    return children
}