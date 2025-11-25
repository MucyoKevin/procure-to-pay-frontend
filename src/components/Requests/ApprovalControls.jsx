import { useState } from 'react';
import { useRequests } from '../../hooks/useRequests';
import { validateApprovalForm } from '../../utils/validators';
import LoadingSpinner from '../Common/LoadingSpinner';
import { CheckCircle, XCircle } from 'lucide-react';
import { useRole } from '../../hooks/useRole';

const ApprovalControls = ({ requestId, onAction }) => {
  const [showApproveModal, setShowApproveModal] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [comments, setComments] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const { approveRequest, rejectRequest } = useRequests();
  const { canApproveRequest } = useRole();

  if (!canApproveRequest()) {
    return null;
  }

  const handleApprove = async () => {
    const validation = validateApprovalForm({ comments });
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setSubmitting(true);
    const result = await approveRequest(requestId, comments);
    setSubmitting(false);

    if (result.success) {
      setShowApproveModal(false);
      setComments('');
      setErrors({});
      if (onAction) onAction();
    }
  };

  const handleReject = async () => {
    const validation = validateApprovalForm({ comments });
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setSubmitting(true);
    const result = await rejectRequest(requestId, comments); // Backend uses 'comments' not 'reason'
    setSubmitting(false);

    if (result.success) {
      setShowRejectModal(false);
      setComments('');
      setErrors({});
      if (onAction) onAction();
    }
  };

  return (
    <div className="mt-6 bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Approval Actions</h3>
      <div className="flex space-x-4">
        <button
          onClick={() => {
            setShowApproveModal(true);
            setShowRejectModal(false);
          }}
          className="flex-1 inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700"
        >
          <CheckCircle className="w-4 h-4 mr-2" />
          Approve
        </button>
        <button
          onClick={() => {
            setShowRejectModal(true);
            setShowApproveModal(false);
          }}
          className="flex-1 inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700"
        >
          <XCircle className="w-4 h-4 mr-2" />
          Reject
        </button>
      </div>

      {/* Approve Modal */}
      {showApproveModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Approve Request</h3>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Comments *
              </label>
              <textarea
                value={comments}
                onChange={(e) => {
                  setComments(e.target.value);
                  if (errors.comments) setErrors({ ...errors, comments: null });
                }}
                rows={4}
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                placeholder="Enter approval comments..."
              />
              {errors.comments && (
                <p className="mt-1 text-sm text-red-600">{errors.comments}</p>
              )}
            </div>
            <div className="flex space-x-4">
              <button
                onClick={() => {
                  setShowApproveModal(false);
                  setComments('');
                  setErrors({});
                }}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleApprove}
                disabled={submitting}
                className="flex-1 px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 disabled:opacity-50"
              >
                {submitting ? <LoadingSpinner size="sm" /> : 'Approve'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reject Modal */}
      {showRejectModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Reject Request</h3>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Reason *
              </label>
              <textarea
                value={comments}
                onChange={(e) => {
                  setComments(e.target.value);
                  if (errors.comments) setErrors({ ...errors, comments: null });
                }}
                rows={4}
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                placeholder="Enter rejection reason..."
              />
              {errors.comments && (
                <p className="mt-1 text-sm text-red-600">{errors.comments}</p>
              )}
            </div>
            <div className="flex space-x-4">
              <button
                onClick={() => {
                  setShowRejectModal(false);
                  setComments('');
                  setErrors({});
                }}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleReject}
                disabled={submitting}
                className="flex-1 px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 disabled:opacity-50"
              >
                {submitting ? <LoadingSpinner size="sm" /> : 'Reject'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ApprovalControls;

