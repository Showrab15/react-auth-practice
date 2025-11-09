import { Eye, EyeOff, Lock, Mail, Phone, User, UserCheck } from "lucide-react";
import { useState } from "react";

// Validation functions
const validateName = (name) => {
  const nameRegex = /^[a-zA-Z\s]+$/;
  return nameRegex.test(name) && name.trim().length > 0;
};

const validateUsername = (username) => {
  const usernameRegex = /^[a-zA-Z0-9@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+$/;
  return usernameRegex.test(username) && username.length >= 3;
};

const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validatePhone = (phone) => {
  const phoneRegex = /^\+?[1-9]\d{1,14}$/;
  return phoneRegex.test(phone);
};

const validatePassword = (password) => {
  const passwordRegex = /^[a-zA-Z0-9@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+$/;
  return passwordRegex.test(password) && password.length >= 6;
};

// Reusable Input Component
const InputField = ({
  type,
  placeholder,
  value,
  onChange,
  error,
  icon: Icon,
  showPasswordToggle,
  onTogglePassword,
  showPassword,
}) => {
  return (
    <div className="mb-4">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Icon className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type={showPasswordToggle && showPassword ? "text" : type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`w-full pl-10 pr-10 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent ${
            error ? "border-red-500" : "border-gray-300"
          }`}
        />
        {showPasswordToggle && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
            <button
              type="button"
              onClick={onTogglePassword}
              className="text-gray-400 hover:text-gray-600"
            >
              {showPassword ? (
                <EyeOff className="h-5 w-5" />
              ) : (
                <Eye className="h-5 w-5" />
              )}
            </button>
          </div>
        )}
      </div>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
};

// Login Component
const LoginScreen = ({ onSwitchToSignup, onLogin }) => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!validateUsername(formData.username)) {
      newErrors.username =
        "Username must be at least 3 characters long and contain only alphanumeric characters and special symbols";
    }

    if (!validatePassword(formData.password)) {
      newErrors.password =
        "Password must be at least 6 characters long and contain alphanumeric characters and special symbols";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      onLogin(formData);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-100 to-blue-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        <div className="bg-teal-600 text-white text-center py-8">
          <h2 className="text-3xl font-bold">Login</h2>
          <p className="text-teal-100 mt-2">Sign in to continue</p>
        </div>

        <div className="p-8">
          <InputField
            type="text"
            placeholder="USERNAME"
            value={formData.username}
            onChange={(e) => handleInputChange("username", e.target.value)}
            error={errors.username}
            icon={User}
          />

          <InputField
            type="password"
            placeholder="NEW PASSWORD"
            value={formData.password}
            onChange={(e) => handleInputChange("password", e.target.value)}
            error={errors.password}
            icon={Lock}
            showPasswordToggle={true}
            onTogglePassword={() => setShowPassword(!showPassword)}
            showPassword={showPassword}
          />

          <button
            onClick={handleSubmit}
            className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300 transform hover:scale-105"
          >
            LOGIN
          </button>

          <div className="text-center mt-6">
            <span className="text-gray-600">Don't have Account? </span>
            <button
              type="button"
              onClick={onSwitchToSignup}
              className="text-teal-600 hover:text-teal-800 font-semibold"
            >
              SignUp
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Signup Component
const SignupScreen = ({ onSwitchToLogin, onSignup }) => {
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!validateName(formData.name)) {
      newErrors.name = "Name must contain only alphabets and cannot be empty";
    }

    if (!validateUsername(formData.username)) {
      newErrors.username =
        "Username must be at least 3 characters long and contain only alphanumeric characters and special symbols";
    }

    if (!validateEmail(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!validatePhone(formData.phone)) {
      newErrors.phone =
        "Please enter a valid phone number with country code (e.g., +1234567890)";
    }

    if (!validatePassword(formData.password)) {
      newErrors.password =
        "Password must be at least 6 characters long and contain alphanumeric characters and special symbols";
    }

    if (formData.username === formData.password) {
      newErrors.password = "Password cannot be the same as username";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      onSignup(formData);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-100 to-blue-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        <div className="bg-teal-600 text-white text-center py-8">
          <h2 className="text-3xl font-bold">Create new Account</h2>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-2 gap-4">
            <InputField
              type="text"
              placeholder="NAME"
              value={formData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
              error={errors.name}
              icon={User}
            />

            <InputField
              type="text"
              placeholder="USERNAME"
              value={formData.username}
              onChange={(e) => handleInputChange("username", e.target.value)}
              error={errors.username}
              icon={UserCheck}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <InputField
              type="email"
              placeholder="EMAIL"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              error={errors.email}
              icon={Mail}
            />

            <InputField
              type="tel"
              placeholder="PHONE NO."
              value={formData.phone}
              onChange={(e) => handleInputChange("phone", e.target.value)}
              error={errors.phone}
              icon={Phone}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <InputField
              type="password"
              placeholder="NEW PASSWORD"
              value={formData.password}
              onChange={(e) => handleInputChange("password", e.target.value)}
              error={errors.password}
              icon={Lock}
              showPasswordToggle={true}
              onTogglePassword={() => setShowPassword(!showPassword)}
              showPassword={showPassword}
            />

            <InputField
              type="password"
              placeholder="CONFIRM NEW PASSWORD"
              value={formData.confirmPassword}
              onChange={(e) =>
                handleInputChange("confirmPassword", e.target.value)
              }
              error={errors.confirmPassword}
              icon={Lock}
              showPasswordToggle={true}
              onTogglePassword={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
              showPassword={showConfirmPassword}
            />
          </div>

          <button
            onClick={handleSubmit}
            className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300 transform hover:scale-105"
          >
            SIGN UP
          </button>

          <div className="text-center mt-6">
            <span className="text-gray-600">Already have an account? </span>
            <button
              type="button"
              onClick={onSwitchToLogin}
              className="text-teal-600 hover:text-teal-800 font-semibold"
            >
              Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Success Component
const SuccessScreen = ({ user, onLogout }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-blue-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 text-center">
        <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <UserCheck className="h-10 w-10 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Welcome!</h2>
        <p className="text-gray-600 mb-6">
          Successfully {user.isNewUser ? "registered" : "logged in"} as{" "}
          <strong>{user.username}</strong>
        </p>
        <button
          onClick={onLogout}
          className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-4 rounded-lg transition duration-300"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

// Main App Component
const App = () => {
  const [currentScreen, setCurrentScreen] = useState("login");
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]); // Mock database

  // Mock Firebase authentication functions
  const mockLogin = (credentials) => {
    const existingUser = users.find((u) => u.username === credentials.username);
    if (existingUser && existingUser.password === credentials.password) {
      setUser({ ...existingUser, isNewUser: false });
      setCurrentScreen("success");
      return true;
    } else {
      alert("Invalid credentials. Please try again or sign up first.");
      return false;
    }
  };

  const mockSignup = (userData) => {
    const existingUser = users.find(
      (u) => u.username === userData.username || u.email === userData.email
    );
    if (existingUser) {
      alert("User with this username or email already exists.");
      return false;
    } else {
      const newUser = { ...userData, isNewUser: true };
      setUsers((prev) => [...prev, newUser]);
      setUser(newUser);
      setCurrentScreen("login");
      alert("Account created successfully! Please login.");
      return true;
    }
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentScreen("login");
  };

  return (
    <div className="App">
      {currentScreen === "login" && (
        <LoginScreen
          onSwitchToSignup={() => setCurrentScreen("signup")}
          onLogin={mockLogin}
        />
      )}

      {currentScreen === "signup" && (
        <SignupScreen
          onSwitchToLogin={() => setCurrentScreen("login")}
          onSignup={mockSignup}
        />
      )}

      {currentScreen === "success" && user && (
        <SuccessScreen user={user} onLogout={handleLogout} />
      )}
    </div>
  );
};

export default App;
