import { useState, useCallback } from 'react';
import * as requestService from '../services/requests';
import { toast } from 'sonner';

/**
 * Hook for managing requests (CRUD operations)
 */
export const useRequests = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchRequests = useCallback(async (params = {}) => {
    setLoading(true);
    setError(null);
    try {
      const data = await requestService.getRequests(params);
      return { success: true, data };
    } catch (err) {
      const errorMessage = err.response?.data?.detail || 'Failed to fetch requests';
      setError(errorMessage);
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchRequest = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      const data = await requestService.getRequest(id);
      return { success: true, data };
    } catch (err) {
      const errorMessage = err.response?.data?.detail || 'Failed to fetch request';
      setError(errorMessage);
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, []);

  const createRequest = useCallback(async (formData) => {
    setLoading(true);
    setError(null);
    try {
      const data = await requestService.createRequest(formData);
      toast.success('Request created successfully');
      return { success: true, data };
    } catch (err) {
      const errorMessage = err.response?.data?.detail || 'Failed to create request';
      setError(errorMessage);
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, []);

  const updateRequest = useCallback(async (id, formData) => {
    setLoading(true);
    setError(null);
    try {
      const data = await requestService.updateRequest(id, formData);
      toast.success('Request updated successfully');
      return { success: true, data };
    } catch (err) {
      const errorMessage = err.response?.data?.detail || 'Failed to update request';
      setError(errorMessage);
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteRequest = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      await requestService.deleteRequest(id);
      toast.success('Request deleted successfully');
      return { success: true };
    } catch (err) {
      const errorMessage = err.response?.data?.detail || 'Failed to delete request';
      setError(errorMessage);
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, []);

  const approveRequest = useCallback(async (id, comments) => {
    setLoading(true);
    setError(null);
    try {
      const data = await requestService.approveRequest(id, comments);
      toast.success('Request approved successfully');
      return { success: true, data };
    } catch (err) {
      const errorMessage = err.response?.data?.detail || 'Failed to approve request';
      setError(errorMessage);
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, []);

  const rejectRequest = useCallback(async (id, reason) => {
    setLoading(true);
    setError(null);
    try {
      const data = await requestService.rejectRequest(id, reason);
      toast.success('Request rejected');
      return { success: true, data };
    } catch (err) {
      const errorMessage = err.response?.data?.detail || 'Failed to reject request';
      setError(errorMessage);
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, []);

  const submitReceipt = useCallback(async (id, formData) => {
    setLoading(true);
    setError(null);
    try {
      const data = await requestService.submitReceipt(id, formData);
      toast.success('Receipt submitted successfully');
      return { success: true, data };
    } catch (err) {
      const errorMessage = err.response?.data?.detail || 'Failed to submit receipt';
      setError(errorMessage);
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    loading,
    error,
    fetchRequests,
    fetchRequest,
    createRequest,
    updateRequest,
    deleteRequest,
    approveRequest,
    rejectRequest,
    submitReceipt,
  };
};

