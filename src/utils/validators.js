/**
 * Validate email format
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate file type
 */
export const isValidFileType = (file, allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf']) => {
  return allowedTypes.includes(file.type);
};

/**
 * Validate file size (in MB)
 */
export const isValidFileSize = (file, maxSizeMB = 10) => {
  const maxSizeBytes = maxSizeMB * 1024 * 1024;
  return file.size <= maxSizeBytes;
};

/**
 * Validate required field
 */
export const isRequired = (value) => {
  if (typeof value === 'string') {
    return value.trim().length > 0;
  }
  return value !== null && value !== undefined;
};

/**
 * Validate amount (positive number)
 */
export const isValidAmount = (amount) => {
  const num = parseFloat(amount);
  return !isNaN(num) && num > 0;
};

/**
 * Validate request form
 */
export const validateRequestForm = (data) => {
  const errors = {};

  if (!isRequired(data.title)) {
    errors.title = 'Title is required';
  }

  if (!isRequired(data.description)) {
    errors.description = 'Description is required';
  }

  if (!isValidAmount(data.amount)) {
    errors.amount = 'Amount must be a positive number';
  }

  // Proforma is optional according to backend API
  // if (!data.proforma && !data.id) {
  //   errors.proforma = 'Proforma document is required';
  // }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Validate approval/rejection form
 */
export const validateApprovalForm = (data) => {
  const errors = {};

  if (!isRequired(data.comments)) {
    errors.comments = 'Comments are required';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

