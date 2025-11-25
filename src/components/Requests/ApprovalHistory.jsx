import { useState, useEffect } from 'react';
import { formatDateTime } from '../../utils/formatters';
import LoadingSpinner from '../Common/LoadingSpinner';
import { CheckCircle, XCircle, Clock } from 'lucide-react';
import * as requestService from '../../services/requests';

const ApprovalHistory = ({ requestId }) => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHistory = async () => {
      setLoading(true);
      // Use dedicated approval history endpoint
      try {
        const data = await requestService.getApprovalHistory(requestId);
        setHistory(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('Failed to load approval history:', error);
        setHistory([]);
      }
      setLoading(false);
    };
    loadHistory();
  }, [requestId]);

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <LoadingSpinner size="sm" />
      </div>
    );
  }

  if (!history || history.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Approval History</h3>
        <p className="text-gray-500">No approval history available</p>
      </div>
    );
  }

  const getActionIcon = (status) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'rejected':
        return <XCircle className="w-5 h-5 text-red-600" />;
      default:
        return <Clock className="w-5 h-5 text-gray-600" />;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Approval History</h3>
      <div className="space-y-4">
        {history.map((item, index) => (
          <div key={index} className="flex items-start space-x-4 pb-4 border-b border-gray-200 last:border-0">
            <div className="flex-shrink-0 mt-1">
              {getActionIcon(item.status)}
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-900 capitalize">
                  {item.level_display || `Level ${item.level}`} - {item.status_display || item.status} by {item.approver_name || 'Pending Assignment'}
                </p>
                <p className="text-sm text-gray-500">
                  {formatDateTime(item.reviewed_at || item.created_at)}
                </p>
              </div>
              {item.comments && (
                <p className="mt-1 text-sm text-gray-600">{item.comments}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ApprovalHistory;

