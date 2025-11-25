import { useState, useEffect, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useRequests } from '../../hooks/useRequests';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { CheckCircle, Clock, FileText, RefreshCw } from 'lucide-react';
import LoadingSpinner from '../Common/LoadingSpinner';
import * as requestService from '../../services/requests';

const ApproverDashboard = () => {
  const [pendingRequests, setPendingRequests] = useState([]);
  const [stats, setStats] = useState({
    pending: 0,
    approvedToday: 0,
  });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const { fetchRequests } = useRequests();
  const location = useLocation();

  const loadDashboardData = useCallback(async () => {
    setLoading(true);
    // Use pending_approvals endpoint for approvers
    try {
      const data = await requestService.getPendingApprovals();
      const requests = Array.isArray(data) ? data : data.results || [];
      setPendingRequests(requests);
      setStats({
        pending: requests.length,
        approvedToday: 0, // Would need separate API call
      });
    } catch (error) {
      console.error('Failed to load pending approvals:', error);
    }
    setLoading(false);
    setRefreshing(false);
  }, []);

  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData, location.pathname]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadDashboardData();
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="px-4 py-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Approver Dashboard</h1>
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-yellow-100 rounded-md p-3">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Pending Approvals</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.pending}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-green-100 rounded-md p-3">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Approved Today</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.approvedToday}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Pending Requests Queue */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Pending Approval Queue</h2>
          </div>
          <div className="divide-y divide-gray-200">
            {pendingRequests.length === 0 ? (
              <div className="px-6 py-12 text-center">
                <CheckCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No pending requests</p>
              </div>
            ) : (
              pendingRequests.map((request) => (
                <Link
                  key={request.id}
                  to={`/requests/${request.id}`}
                  className="block px-6 py-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{request.title}</p>
                      <p className="text-sm text-gray-500 mt-1">
                        Request #{request.id} • {formatCurrency(request.amount)} • Created{' '}
                        {formatDate(request.created_at)}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        By: {request.created_by_email || 'N/A'}
                      </p>
                    </div>
                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800">
                      Pending
                    </span>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApproverDashboard;

