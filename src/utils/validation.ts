// Validation utilities for form inputs

export const validateName = (name: string): string | null => {
  if (!name || name.trim().length === 0) {
    return "Full name is required";
  }
  if (name.trim().length < 2) {
    return "Name must be at least 2 characters";
  }
  if (name.trim().length > 50) {
    return "Name must not exceed 50 characters";
  }
  if (!/^[a-zA-Z\s-]+$/.test(name)) {
    return "Name can only contain letters, spaces, and hyphens";
  }
  return null;
};

export const validateEmail = (email: string): string | null => {
  if (!email || email.trim().length === 0) {
    return "Email is required";
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return "Please enter a valid email address";
  }
  return null;
};

export const validatePassword = (password: string): string | null => {
  if (!password || password.length === 0) {
    return "Password is required";
  }
  if (password.length < 8) {
    return "Password must be at least 8 characters";
  }
  if (!/[A-Z]/.test(password)) {
    return "Password must contain at least one uppercase letter";
  }
  if (!/[a-z]/.test(password)) {
    return "Password must contain at least one lowercase letter";
  }
  if (!/[0-9]/.test(password)) {
    return "Password must contain at least one number";
  }
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    return "Password must contain at least one special character";
  }
  return null;
};

export const validatePhone = (phone: string): string | null => {
  if (!phone || phone.trim().length === 0) {
    return null; // Optional field
  }
  // Simple phone validation - accepts various formats
  const phoneRegex = /^[\d\s\-\+\(\)]+$/;
  if (!phoneRegex.test(phone)) {
    return "Please enter a valid phone number";
  }
  if (phone.replace(/\D/g, "").length < 10) {
    return "Phone number must be at least 10 digits";
  }
  return null;
};

export const validateAdminKey = (key: string): string | null => {
  if (!key || key.trim().length === 0) {
    return "Admin key is required";
  }
  if (!/^\d{6}$/.test(key)) {
    return "Admin key must be exactly 6 digits";
  }
  return null;
};

export const passwordRequirementsMsg = `Password must contain:
• At least 8 characters
• One uppercase letter
• One lowercase letter
• One number
• One special character (!@#$%^&*(),.?":{}|<>)`;
