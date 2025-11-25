import { useState } from 'react';
import { useFileUpload } from '../../hooks/useFileUpload';
import { useRequests } from '../../hooks/useRequests';
import { Upload, X, FileText, CheckCircle, AlertCircle } from 'lucide-react';
import LoadingSpinner from '../Common/LoadingSpinner';

const ReceiptUpload = ({ requestId, onUploadSuccess }) => {
  const [uploading, setUploading] = useState(false);
  const [validationResults, setValidationResults] = useState(null);
  
  const { file, preview, handleFileSelect, clearFile } = useFileUpload({
    allowedTypes: ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'],
    maxSizeMB: 10,
  });
  
  const { submitReceipt } = useRequests();

  const handleChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      handleFileSelect(selectedFile);
      setValidationResults(null);
    }
  };

  const handleSubmit = async () => {
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('receipt', file);

    const result = await submitReceipt(requestId, formData);
    setUploading(false);

    if (result.success) {
      setValidationResults(result.data.validation_results || null);
      if (onUploadSuccess) {
        onUploadSuccess(result.data);
      }
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Receipt Document
        </label>
        <div className="mt-1 flex items-center space-x-4">
          <label className="cursor-pointer inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
            <Upload className="w-4 h-4 mr-2" />
            {file ? 'Change File' : 'Choose File'}
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleChange}
              className="hidden"
            />
          </label>
          {file && (
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">{file.name}</span>
              <button
                type="button"
                onClick={() => {
                  clearFile();
                  setValidationResults(null);
                }}
                className="text-red-600 hover:text-red-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
        {preview && (
          <div className="mt-2">
            <img src={preview} alt="Preview" className="max-w-xs rounded-md border border-gray-200" />
          </div>
        )}
      </div>

      {file && (
        <button
          onClick={handleSubmit}
          disabled={uploading}
          className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
        >
          {uploading ? (
            <>
              <LoadingSpinner size="sm" className="mr-2" />
              Uploading...
            </>
          ) : (
            'Upload Receipt'
          )}
        </button>
      )}

      {validationResults && (
        <div className="mt-4 p-4 bg-gray-50 rounded-md">
          <h4 className="text-sm font-medium text-gray-900 mb-2">Validation Results</h4>
          {validationResults.matched ? (
            <div className="flex items-center space-x-2 text-green-600">
              <CheckCircle className="w-5 h-5" />
              <span className="text-sm">Receipt matches the purchase order</span>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-yellow-600">
                <AlertCircle className="w-5 h-5" />
                <span className="text-sm">Validation warnings found</span>
              </div>
              {validationResults.warnings && validationResults.warnings.length > 0 && (
                <ul className="list-disc list-inside text-sm text-gray-600 ml-7">
                  {validationResults.warnings.map((warning, index) => (
                    <li key={index}>{warning}</li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ReceiptUpload;

