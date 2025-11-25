import { useAuth } from './useAuth';
import * as permissions from '../utils/permissions';

/**
 * Hook to check user roles and permissions
 */
export const useRole = () => {
  const { getUserRole } = useAuth();
  const userRole = getUserRole();

  return {
    userRole,
    hasRole: (role) => permissions.hasRole(userRole, role),
    hasAnyRole: (roles) => permissions.hasAnyRole(userRole, roles),
    canCreateRequest: () => permissions.canCreateRequest(userRole),
    canApproveRequest: () => permissions.canApproveRequest(userRole),
    canViewAllRequests: () => permissions.canViewAllRequests(userRole),
    canUploadReceipt: () => permissions.canUploadReceipt(userRole),
    canEditRequest: (request) => permissions.canEditRequest(userRole, request, useAuth().user?.id),
    canDeleteRequest: (request) => permissions.canDeleteRequest(userRole, request, useAuth().user?.id),
    getDashboardRoute: () => permissions.getDashboardRoute(userRole),
  };
};

