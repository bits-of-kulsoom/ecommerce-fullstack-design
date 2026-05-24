// src/components/ProtectedRoute.jsx
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function ProtectedRoute() {
  const { user, loading, isAdmin } = useAuth();

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-gray-50 text-gray-400">Verifying session clearance...</div>;
  }

  // If not logged in, or logged in but NOT an administrator, bounce them out to login page
  if (!user || !isAdmin) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />; // Renders nested admin sub-pages cleanly if authorized
}