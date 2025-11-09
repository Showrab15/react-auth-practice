// src/utils/validation.js

export const validateName = (name) =>
  /^[A-Za-z\s]+$/.test(name) ? "" : "Only alphabets allowed";
export const validateUsername = (username) =>
  /^[a-zA-Z0-9._-]+$/.test(username) ? "" : "Invalid username";
export const validateEmail = (email) =>
  /^\S+@\S+\.\S+$/.test(email) ? "" : "Invalid email";
export const validatePhone = (phone) =>
  /^\+\d{1,3}\d{7,12}$/.test(phone) ? "" : "Invalid phone number";
export const validatePassword = (password, username) => {
  if (password === username) return "Password should not be same as username";
  return /^[a-zA-Z0-9!@#$%^&*]+$/.test(password) ? "" : "Invalid password";
};
export const validateConfirmPassword = (password, confirm) =>
  password === confirm ? "" : "Passwords do not match";
