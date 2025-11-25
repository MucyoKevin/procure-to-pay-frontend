import { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useRequests } from '../../hooks/useRequests';
import { formatDate, formatCurrency, formatDateTime } from '../../utils/formatters';
import { useRole } from '../../hooks/useRole';
import LoadingSpinner from '../Common/LoadingSpinner';
import ApprovalControls from './ApprovalControls';
import ApprovalHistory from './ApprovalHistory';
import { ArrowLeft, Edit, Trash2 } from 'lucide-react';

const RequestDetail = () => {
  const { id } = useParams();
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);

  const { fetchRequest, deleteRequest } = useRequests();
  const { canEditRequest, canDeleteRequest } = useRole();

  const loadRequest = useCallback(async () => {
    setLoading(true);
    const result = await fetchRequest(id);
    if (result.success) {
      setRequest(result.data);
    }
    setLoading(false);
  }, [id, fetchRequest]);

  useEffect(() => {
    loadRequest();
  }, [loadRequest]);

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this request?')) {
      const result = await deleteRequest(id);
      if (result.success) {
        window.location.href = '/requests';
      }
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!request) {
    return (
      <div className="px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <p className="text-gray-500">Request not found</p>
        </div>
      </div>
    );
  }

  const statusColors = {
    draft: 'bg-gray-100 text-gray-800',
    pending: 'bg-yellow-100 text-yellow-800',
    approved: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800',
  };

  const canEdit = canEditRequest(request);
  const canDelete = canDeleteRequest(request);

  return (
    <div className="px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <Link
          to="/requests"
          className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Requests
        </Link>

        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{request.title}</h1>
                <p className="text-sm text-gray-500 mt-1">
                  Request #{request.id} • Created {formatDateTime(request.created_at)}
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <span
                  className={`px-3 py-1 inline-flex text-sm font-semibold rounded-full ${
                    statusColors[request.status] || statusColors.pending
                  }`}
                >
                  {request.status}
                </span>
                {canEdit && (
                  <Link
                    to={`/requests/${id}/edit`}
                    className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md"
                  >
                    <Edit className="w-5 h-5" />
                  </Link>
                )}
                {canDelete && (
                  <button
                    onClick={handleDelete}
                    className="p-2 text-red-600 hover:text-red-900 hover:bg-red-50 rounded-md"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="px-6 py-4 space-y-6">
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">Description</h3>
              <p className="text-gray-900">{request.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Amount</h3>
                <p className="text-lg font-semibold text-gray-900">
                  {formatCurrency(request.amount)}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Created By</h3>
                <p className="text-gray-900">{request.created_by_name || request.created_by_email || 'N/A'}</p>
              </div>
            </div>

            {request.proforma_url && (
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-2">Proforma Document</h3>
                <a
                  href={request.proforma_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 underline"
                >
                  View Document
                </a>
              </div>
            )}

            {request.purchase_order_url && (
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-2">Purchase Order</h3>
                <a
                  href={request.purchase_order_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 underline"
                >
                  View Purchase Order
                </a>
              </div>
            )}

            {request.receipt_url && (
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-2">Receipt</h3>
                <a
                  href={request.receipt_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 underline"
                >
                  View Receipt
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Approval Controls */}
        {request.status === 'pending' && <ApprovalControls requestId={id} onAction={loadRequest} />}

        {/* Approval History */}
        <div className="mt-6">
          <ApprovalHistory requestId={id} />
        </div>
      </div>
    </div>
  );
};

export default RequestDetail;

