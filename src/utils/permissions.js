/**
 * Role definitions (matching backend)
 */
export const ROLES = {
  STAFF: 'staff',
  APPROVER_LEVEL_1: 'approver_l1',
  APPROVER_LEVEL_2: 'approver_l2',
  FINANCE: 'finance',
  ADMIN: 'admin',
};

/**
 * Check if user has specific role
 */
export const hasRole = (userRole, requiredRole) => {
  if (!userRole) return false;
  return userRole === requiredRole;
};

/**
 * Check if user has any of the required roles
 */
export const hasAnyRole = (userRole, requiredRoles) => {
  if (!userRole || !Array.isArray(requiredRoles)) return false;
  return requiredRoles.includes(userRole);
};

/**
 * Check if user can create requests
 */
export const canCreateRequest = (userRole) => {
  return hasAnyRole(userRole, [ROLES.STAFF, ROLES.ADMIN]);
};

/**
 * Check if user can approve requests
 */
export const canApproveRequest = (userRole) => {
  return hasAnyRole(userRole, [
    ROLES.APPROVER_LEVEL_1,
    ROLES.APPROVER_LEVEL_2,
    ROLES.ADMIN,
  ]);
};

/**
 * Check if user can view all requests
 */
export const canViewAllRequests = (userRole) => {
  return hasAnyRole(userRole, [
    ROLES.APPROVER_LEVEL_1,
    ROLES.APPROVER_LEVEL_2,
    ROLES.FINANCE,
    ROLES.ADMIN,
  ]);
};

/**
 * Check if user can upload receipts
 */
export const canUploadReceipt = (userRole) => {
  return hasAnyRole(userRole, [ROLES.FINANCE, ROLES.ADMIN]);
};

/**
 * Check if user can edit request
 */
export const canEditRequest = (userRole, request, currentUserId) => {
  if (hasAnyRole(userRole, [ROLES.ADMIN])) return true;
  if (request.status === 'draft' && request.created_by === currentUserId) return true;
  return false;
};

/**
 * Check if user can delete request
 */
export const canDeleteRequest = (userRole, request, currentUserId) => {
  if (hasAnyRole(userRole, [ROLES.ADMIN])) return true;
  if (request.status === 'draft' && request.created_by === currentUserId) return true;
  return false;
};

/**
 * Get dashboard route based on role
 */
export const getDashboardRoute = (userRole) => {
  if (!userRole) return '/dashboard/staff';
  
  switch (userRole) {
    case ROLES.STAFF:
      return '/dashboard/staff';
    case ROLES.APPROVER_LEVEL_1:
    case ROLES.APPROVER_LEVEL_2:
      return '/dashboard/approver';
    case ROLES.FINANCE:
      return '/dashboard/finance';
    case ROLES.ADMIN:
      return '/dashboard/admin';
    default:
      return '/dashboard/staff';
  }
};

