import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AuthForm from './components/AuthForm';
import DocumentViewer from './components/DocumentViewer';
import './App.css';

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check localStorage for login state on component mount
  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn');
    if (loggedIn === 'true') {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogin = () => {
    setIsLoggedIn(true);
    localStorage.setItem('isLoggedIn', 'true');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('isLoggedIn');
  };

  return (
    <Router>
      <div className="app-container">
        <Routes>
          {/* Login Route */}
          <Route
            path="/login"
            element={
              !isLoggedIn ? (
                <AuthForm onLogin={handleLogin} />
              ) : (
                <Navigate to="/document-viewer" />
              )
            }
          />

          {/* Document Viewer Route */}
          <Route
            path="/document-viewer"
            element={
              isLoggedIn ? (
                <>
                  <button onClick={handleLogout} className="logout-button">
                    Logout
                  </button>
                  <DocumentViewer />
                </>
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          {/* Default Route */}
          <Route path="/" element={<Navigate to="/login" />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
