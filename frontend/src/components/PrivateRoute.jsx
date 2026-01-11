import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-primary-600 text-lg">Loading...</div>
      </div>
    );
  }

  if (!user || user.role !== 'CUSTOMER') {
    return <Navigate to="/customer/login" replace />;
  }

  return children;
};

export default PrivateRoute;

