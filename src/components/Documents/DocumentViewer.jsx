import { FileText, Download, X } from 'lucide-react';

const DocumentViewer = ({ url, title, onClose }) => {
  if (!url) return null;

  const isPDF = url.toLowerCase().endsWith('.pdf') || url.includes('application/pdf');
  const isImage = url.match(/\.(jpg|jpeg|png|gif)$/i) || url.includes('image/');

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <FileText className="w-5 h-5 text-gray-600" />
            <h3 className="text-lg font-semibold text-gray-900">{title || 'Document'}</h3>
          </div>
          <div className="flex items-center space-x-2">
            <a
              href={url}
              download
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md"
            >
              <Download className="w-5 h-5" />
            </a>
            {onClose && (
              <button
                onClick={onClose}
                className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
        <div className="flex-1 overflow-auto p-4">
          {isPDF ? (
            <iframe
              src={url}
              className="w-full h-full min-h-[500px] border border-gray-200 rounded"
              title={title}
            />
          ) : isImage ? (
            <img src={url} alt={title} className="max-w-full h-auto mx-auto" />
          ) : (
            <div className="text-center py-12">
              <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">Preview not available</p>
              <a
                href={url}
                download
                className="mt-4 inline-flex items-center text-blue-600 hover:text-blue-800"
              >
                <Download className="w-4 h-4 mr-2" />
                Download Document
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DocumentViewer;

