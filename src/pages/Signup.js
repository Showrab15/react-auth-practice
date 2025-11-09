// src/pages/Signup.jsx
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import InputFiled from "../components/InputFiled";
import { auth } from "../firebase";
import {
  validateConfirmPassword,
  validateEmail,
  validateName,
  validatePassword,
  validatePhone,
  validateUsername,
} from "../utils/validation";

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {
      name: validateName(form.name),
      username: validateUsername(form.username),
      email: validateEmail(form.email),
      phone: validatePhone(form.phone),
      password: validatePassword(form.password, form.username),
      confirm: validateConfirmPassword(form.password, form.confirm),
    };

    setErrors(newErrors);
    if (Object.values(newErrors).some((err) => err)) return;

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        form.email,
        form.password
      );
      await updateProfile(userCredential.user, { displayName: form.name });
      alert("Account created successfully!");
      navigate("/");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded shadow-md w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-6">Sign Up</h2>
        <InputFiled
          label="Name"
          name="name"
          value={form.name}
          onChange={handleChange}
          error={errors.name}
        />
        <InputFiled
          label="Username"
          name="username"
          value={form.username}
          onChange={handleChange}
          error={errors.username}
        />
        <InputFiled
          label="Email"
          name="email"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
        />
        <InputFiled
          label="Phone"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          error={errors.phone}
        />
        <InputFiled
          label="Password"
          name="password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
          showPasswordToggle
        />
        <InputFiled
          label="Confirm Password"
          name="confirm"
          value={form.confirm}
          onChange={handleChange}
          error={errors.confirm}
          showPasswordToggle
        />
        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded mt-4 hover:bg-blue-600"
        >
          Sign Up
        </button>
        <p className="mt-4 text-center">
          Already have an account?{" "}
          <Link to="/" className="text-blue-500">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
