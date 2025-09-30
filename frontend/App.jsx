// Calling in required imports to handle inter-page routing
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
// Call in our pages
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'
import ProtectedRoute from "./components/ProtectedRoute.jsx"

function App(){
    return(
        <Router>
            {/* Specify multiple routes*/}
            <Routes>
                {/* Each route has path, and element*/}
                <Route path="/" element={<Home/>}/>
                <Route path="/login" element={<Login/>}/>
                <Route path="/Dashboard" element={<ProtectedRoute><Dashboard/></ProtectedRoute>}/>
            </Routes>
        </Router>
    )
}

export default App