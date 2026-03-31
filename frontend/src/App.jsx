import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';


import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Contacts from './pages/Contacts';
import AddContactForm from './pages/AddContactForm';
import Layout from './components/Layout';
import Categories from './pages/Categories';
import Tags from './pages/Tags';
import Template from './pages/Template';

function App() {

  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (token) => {
    localStorage.setItem('token', token);
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    delete axios.defaults.headers.common['Authorization'];
    setIsAuthenticated(false);
  };

  return (
    <Router>
      <Routes>

        {/* ✅ DEFAULT ROUTE */}
        <Route 
          path="/" 
          element={<Navigate to="/login" />} 
        />

        {/* ✅ LOGIN */}
        <Route 
          path="/login"
          element={!isAuthenticated ? <Login onLogin={handleLogin} /> : <Navigate to="/dashboard" />}
        />

                <Route 
        path="/register"
        element={!isAuthenticated ? <Register /> : <Navigate to="/dashboard" />}
        />

         {/* 🔥 COMMON LAYOUT ROUTES */}
  <Route element={<Layout onLogout={handleLogout} />}>

      ✅ DASHBOARD
        <Route 
          path="/dashboard"
          element={isAuthenticated ? <Dashboard onLogout={handleLogout} /> : <Navigate to="/login" />}
        />

              <Route 
        path="/contacts"
        element={isAuthenticated ? <Contacts /> : <Navigate to="/login" />}
      />
        
      <Route path="/add-contact" element={<AddContactForm />} />

      <Route path="/categories" element={<Categories />} />

      <Route path="/tags" element={<Tags />} />

      <Route path="/template" element={<Template />} />

  </Route>

        {/* ✅ DASHBOARD
        <Route 
          path="/dashboard"
          element={isAuthenticated ? <Dashboard onLogout={handleLogout} /> : <Navigate to="/login" />}
        />

        <Route 
  path="/contacts"
  element={isAuthenticated ? <Contacts /> : <Navigate to="/login" />}
/> */}

        {/* ✅ OPTIONAL: HANDLE UNKNOWN ROUTES */}
        <Route 
          path="*" 
          element={<Navigate to="/login" />} 
        />

      </Routes>
    </Router>
  );
}

export default App;