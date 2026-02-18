import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import LearnerDashboard from './pages/LearnerDashboard';
import LandingPage from './pages/LandingPage';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import Profile from './pages/Profile';
import Notifications from './pages/Notifications';
import Schedule from './pages/Schedule';
import Messages from './pages/Messages';
import Progress from './pages/Progress';
import Settings from './pages/Settings';
import FindTutors from './pages/FindTutors';
import TutorDashboard from './pages/TutorDashboard';
import TutorRequests from './pages/TutorRequests';
import TutorStudents from './pages/TutorStudents';
import TutorEarnings from './pages/TutorEarnings';
import AdminDashboard from './pages/AdminDashboard';
import AdminUsers from './pages/AdminUsers';
import AdminVerifications from './pages/AdminVerifications';
import AdminFinances from './pages/AdminFinances';

// Protected Route Component (Simple check)
const ProtectedRoute = ({ children, allowedRoles }) => {
  const token = localStorage.getItem('token');
  const userRole = localStorage.getItem('role');

  if (!token) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(userRole)) return <Navigate to="/" replace />;

  return children;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />

        {/* Protected Routes */}
        <Route
          path="/learner-dashboard"
          element={
            <ProtectedRoute allowedRoles={['learner']}>
              <LearnerDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/notifications"
          element={
            <ProtectedRoute>
              <Notifications />
            </ProtectedRoute>
          }
        />

        <Route
          path="/find-tutors"
          element={
            <ProtectedRoute allowedRoles={['learner']}>
              <FindTutors />
            </ProtectedRoute>
          }
        />

        <Route
          path="/schedule"
          element={
            <ProtectedRoute allowedRoles={['learner', 'tutor']}>
              <Schedule />
            </ProtectedRoute>
          }
        />
        <Route
          path="/messages"
          element={
            <ProtectedRoute allowedRoles={['learner', 'tutor']}>
              <Messages />
            </ProtectedRoute>
          }
        />

        <Route
          path="/progress"
          element={
            <ProtectedRoute allowedRoles={['learner']}>
              <Progress />
            </ProtectedRoute>
          }
        />

        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          }
        />
        {/* Tutor Portal */}
        <Route
          path="/tutor-dashboard"
          element={
            <ProtectedRoute allowedRoles={['tutor']}>
              <TutorDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/tutor-requests"
          element={
            <ProtectedRoute allowedRoles={['tutor']}>
              <TutorRequests />
            </ProtectedRoute>
          }
        />
        <Route
          path="/tutor-students"
          element={
            <ProtectedRoute allowedRoles={['tutor']}>
              <TutorStudents />
            </ProtectedRoute>
          }
        />
        <Route
          path="/tutor-earnings"
          element={
            <ProtectedRoute allowedRoles={['tutor']}>
              <TutorEarnings />
            </ProtectedRoute>
          }
        />

        {/* Admin Portal */}
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin-users"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminUsers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin-verifications"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminVerifications />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin-finances"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminFinances />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
