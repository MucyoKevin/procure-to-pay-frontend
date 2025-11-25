import { useState, useCallback } from 'react';
import { isValidFileType, isValidFileSize } from '../utils/validators';
import { toast } from 'sonner';

/**
 * Hook for handling file uploads with validation
 */
export const useFileUpload = (options = {}) => {
  const {
    maxSizeMB = 10,
    allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'],
  } = options;

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  // Handle file selection
  const handleFileSelect = useCallback((selectedFile) => {
    if (!selectedFile) {
      setFile(null);
      setPreview(null);
      return { success: false, error: 'No file selected' };
    }

    // Validate file type
    if (!isValidFileType(selectedFile, allowedTypes)) {
      const error = `Invalid file type. Allowed types: ${allowedTypes.join(', ')}`;
      toast.error(error);
      return { success: false, error };
    }

    // Validate file size
    if (!isValidFileSize(selectedFile, maxSizeMB)) {
      const error = `File size exceeds ${maxSizeMB}MB limit`;
      toast.error(error);
      return { success: false, error };
    }

    setFile(selectedFile);

    // Create preview for images
    if (selectedFile.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(selectedFile);
    } else {
      setPreview(null);
    }

    return { success: true };
  }, [allowedTypes, maxSizeMB]);

  // Clear file
  const clearFile = useCallback(() => {
    setFile(null);
    setPreview(null);
    setProgress(0);
  }, []);

  // Upload file (this would be used with FormData in actual upload)
  const uploadFile = useCallback(async (uploadFn) => {
    if (!file) {
      return { success: false, error: 'No file selected' };
    }

    setUploading(true);
    setProgress(0);

    try {
      // Simulate progress (in real implementation, use axios onUploadProgress)
      const progressInterval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 100);

      const result = await uploadFn(file);

      clearInterval(progressInterval);
      setProgress(100);
      setUploading(false);

      return { success: true, data: result };
    } catch (error) {
      setUploading(false);
      setProgress(0);
      const errorMessage = error.response?.data?.detail || 'Upload failed';
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    }
  }, [file]);

  return {
    file,
    preview,
    uploading,
    progress,
    handleFileSelect,
    clearFile,
    uploadFile,
  };
};

