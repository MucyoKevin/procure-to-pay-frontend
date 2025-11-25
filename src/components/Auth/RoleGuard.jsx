import { Navigate } from 'react-router-dom';
import { useRole } from '../../hooks/useRole';
import { useAuth } from '../../hooks/useAuth';

const RoleGuard = ({ children, allowedRoles, fallbackPath = '/dashboard' }) => {
  const { hasAnyRole } = useRole();
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  if (!hasAnyRole(allowedRoles)) {
    return <Navigate to={fallbackPath} replace />;
  }

  return children;
};

export default RoleGuard;

