import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AuthPage from "./pages/AuthPage";
import ChatPage from "./pages/ChatPage";
import { AuthProvider } from "./context/AuthContext";
import Login from "./Login";
import Navbar from "./components/NavBar";
import Profile from "./pages/Profile";


const PrivateRoute = ({ children }) => {
  const user = localStorage.getItem("user");
  return user ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <>
    
   
    <Router>
      
      <AuthProvider>
      
        <ToastContainer position="top-center" autoClose={2000} />
        
        
        <Routes>
          <Route path="/login" element={<Login/>} />

          <Route
            path="/chat"
            element={
              <PrivateRoute>
               <Navbar/>
                <ChatPage />
              </PrivateRoute>
            }
        />
        <Route path="/profile" element={<Profile/>}/>
          
          
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </AuthProvider>
    </Router>
    </>
  );
}
export default App;