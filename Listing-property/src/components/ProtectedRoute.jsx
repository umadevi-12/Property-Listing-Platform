import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();

  // While checking auth, don't render anything
  if (loading) return null;

  return isAuthenticated ? children : <Navigate to="/signin" replace />;
}
