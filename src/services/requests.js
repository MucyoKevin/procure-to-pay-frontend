import api from './api';

/**
 * Get all requests with optional filters
 */
export const getRequests = async (params = {}) => {
  const response = await api.get('/v1/purchase-requests/', { params });
  return response.data;
};

/**
 * Get my requests (staff only)
 */
export const getMyRequests = async (params = {}) => {
  const response = await api.get('/v1/purchase-requests/my_requests/', { params });
  return response.data;
};

/**
 * Get pending approvals (approvers)
 */
export const getPendingApprovals = async () => {
  const response = await api.get('/v1/purchase-requests/pending_approvals/');
  return response.data;
};

/**
 * Get approved requests (finance)
 */
export const getApprovedRequests = async () => {
  const response = await api.get('/v1/purchase-requests/approved_requests/');
  return response.data;
};

/**
 * Get single request by ID
 */
export const getRequest = async (id) => {
  const response = await api.get(`/v1/purchase-requests/${id}/`);
  return response.data;
};

/**
 * Create new request
 */
export const createRequest = async (formData) => {
  const response = await api.post('/v1/purchase-requests/', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

/**
 * Update request
 */
export const updateRequest = async (id, formData) => {
  const response = await api.patch(`/v1/purchase-requests/${id}/`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

/**
 * Delete request
 */
export const deleteRequest = async (id) => {
  const response = await api.delete(`/v1/purchase-requests/${id}/`);
  return response.data;
};

/**
 * Approve request
 */
export const approveRequest = async (id, comments) => {
  const response = await api.patch(`/v1/purchase-requests/${id}/approve/`, { comments });
  return response.data;
};

/**
 * Reject request
 */
export const rejectRequest = async (id, comments) => {
  const response = await api.patch(`/v1/purchase-requests/${id}/reject/`, { comments });
  return response.data;
};

/**
 * Submit receipt for request
 */
export const submitReceipt = async (id, formData) => {
  const response = await api.post(`/v1/purchase-requests/${id}/submit_receipt/`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

/**
 * Get approval history for request
 */
export const getApprovalHistory = async (id) => {
  const response = await api.get(`/v1/purchase-requests/${id}/approval_history/`);
  return response.data;
};

/**
 * Download purchase order PDF
 */
export const downloadPurchaseOrder = async (id) => {
  const response = await api.get(`/v1/purchase-requests/${id}/download_po/`, {
    responseType: 'blob',
  });
  return response.data;
};

/**
 * Download proforma invoice
 */
export const downloadProforma = async (id) => {
  const response = await api.get(`/v1/purchase-requests/${id}/download_proforma/`, {
    responseType: 'blob',
  });
  return response.data;
};

/**
 * Download receipt
 */
export const downloadReceipt = async (id) => {
  const response = await api.get(`/v1/purchase-requests/${id}/download_receipt/`, {
    responseType: 'blob',
  });
  return response.data;
};

