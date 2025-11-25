import { useFileUpload } from '../../hooks/useFileUpload';
import { Upload, X, FileText } from 'lucide-react';

const ProformaUpload = ({ onFileSelect, existingFile }) => {
  const { file, preview, handleFileSelect, clearFile } = useFileUpload({
    allowedTypes: ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'],
    maxSizeMB: 10,
  });

  const handleChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      const result = handleFileSelect(selectedFile);
      if (result.success && onFileSelect) {
        onFileSelect(selectedFile);
      }
    }
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Proforma Document
      </label>
      {existingFile && !file && (
        <div className="mb-2 p-3 bg-gray-50 rounded-md flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <FileText className="w-5 h-5 text-gray-400" />
            <span className="text-sm text-gray-600">Current file attached</span>
          </div>
          <a
            href={existingFile}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-blue-600 hover:text-blue-800"
          >
            View
          </a>
        </div>
      )}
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
              onClick={clearFile}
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
  );
};

export default ProformaUpload;

