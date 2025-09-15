import React from "react";
import { Navigate, Route, Routes, BrowserRouter as Router } from "react-router-dom";
import { AuthContext, AuthProvider } from "./context/AuthContext";
import {ToastContainer} from 'react-toastify'
import Register from "./components/Register";
import TodoList from "./components/TodoList";
import Login from "./components/Login";


const PrivateRoute = ({ children }) => {
  const { user, loading } = React.useContext(AuthContext);
  if (loading) return <div>Loading</div>;
  return user ? children : <Navigate to="/login" />;
};

const App = () => {
  return (
    <>
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login/>} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/"
            element={
              <PrivateRoute>
                <TodoList />
              </PrivateRoute>
            }
          />
        </Routes>
      </Router>
      <ToastContainer/>
    </AuthProvider>
    
    </>
  );
};

export default App;
