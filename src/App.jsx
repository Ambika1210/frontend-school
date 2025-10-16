import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import LoginPage from './pages/loginPage';
import StudentPage from './pages/StudentPage';
import TeacherPage from './pages/teacher/TeacherPage.jsx';


const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('authToken');
  return token ? children : <Navigate to="/login" replace />;
};

const App = () => (
  <Router>
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
      <Route path="/manage-student" element={<PrivateRoute><StudentPage /></PrivateRoute>} />
      <Route path="/manage-teacher" element={<PrivateRoute><TeacherPage /></PrivateRoute>} />
      <Route path="/" element={<Navigate to="/login" replace />} />
    </Routes>
  </Router>
);

export default App;