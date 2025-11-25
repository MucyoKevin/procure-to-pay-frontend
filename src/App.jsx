import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import { AuthProvider } from './context/AuthContext';
import ErrorBoundary from './components/Common/ErrorBoundary';
import ProtectedRoute from './components/Auth/ProtectedRoute';
import RoleGuard from './components/Auth/RoleGuard';
import Layout from './pages/Layout';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ReceiptsPage from './pages/ReceiptsPage';
import StaffDashboard from './components/Dashboard/StaffDashboard';
import ApproverDashboard from './components/Dashboard/ApproverDashboard';
import FinanceDashboard from './components/Dashboard/FinanceDashboard';
import RequestList from './components/Requests/RequestList';
import RequestForm from './components/Requests/RequestForm';
import RequestDetail from './components/Requests/RequestDetail';
import { ROLES } from './utils/permissions';
import { useAuth } from './hooks/useAuth';

// Component to redirect to appropriate dashboard based on role
const DashboardRedirect = () => {
  const { getUserRole } = useAuth();
  const role = getUserRole();
  
  if (role === ROLES.STAFF) {
    return <Navigate to="/dashboard/staff" replace />;
  } else if (role === ROLES.APPROVER_LEVEL_1 || role === ROLES.APPROVER_LEVEL_2) {
    return <Navigate to="/dashboard/approver" replace />;
  } else if (role === ROLES.FINANCE) {
    return <Navigate to="/dashboard/finance" replace />;
  }
  
  return <Navigate to="/dashboard/staff" replace />;
};

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            
            {/* Protected Routes */}
            <Route element={<Layout />}>
              <Route path="/" element={<DashboardRedirect />} />
              <Route path="/dashboard" element={<DashboardRedirect />} />
              
              <Route
                path="/dashboard/staff"
                element={
                  <RoleGuard allowedRoles={[ROLES.STAFF, ROLES.ADMIN]}>
                    <StaffDashboard />
                  </RoleGuard>
                }
              />
              <Route
                path="/dashboard/approver"
                element={
                  <RoleGuard
                    allowedRoles={[ROLES.APPROVER_LEVEL_1, ROLES.APPROVER_LEVEL_2, ROLES.ADMIN]}
                  >
                    <ApproverDashboard />
                  </RoleGuard>
                }
              />
              <Route
                path="/dashboard/finance"
                element={
                  <RoleGuard allowedRoles={[ROLES.FINANCE, ROLES.ADMIN]}>
                    <FinanceDashboard />
                  </RoleGuard>
                }
              />
              
              <Route path="/requests" element={<RequestList />} />
              <Route
                path="/requests/new"
                element={
                  <RoleGuard allowedRoles={[ROLES.STAFF, ROLES.ADMIN]}>
                    <RequestForm />
                  </RoleGuard>
                }
              />
              <Route path="/requests/:id" element={<RequestDetail />} />
              <Route
                path="/requests/:id/edit"
                element={
                  <ProtectedRoute>
                    <RequestForm />
                  </ProtectedRoute>
                }
              />
              
              <Route
                path="/requests/approval-queue"
                element={
                  <RoleGuard
                    allowedRoles={[ROLES.APPROVER_LEVEL_1, ROLES.APPROVER_LEVEL_2, ROLES.ADMIN]}
                  >
                    <RequestList />
                  </RoleGuard>
                }
              />
              
              <Route
                path="/receipts"
                element={
                  <RoleGuard allowedRoles={[ROLES.FINANCE, ROLES.ADMIN]}>
                    <ReceiptsPage />
                  </RoleGuard>
                }
              />
            </Route>
            
            {/* Catch all - redirect to login */}
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
          <Toaster position="top-right" />
        </BrowserRouter>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
