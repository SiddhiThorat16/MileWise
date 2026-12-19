// E:\Frigga Cloud Company\MileWise\client\src\pages\Login.jsx

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CarFront } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login, loading } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      await login(formData);
      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message || "Login failed. Please try again."
      );
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-showcase" aria-hidden="true">
        <div className="auth-showcase-content">
          <div className="auth-brand"><CarFront size={26} /> MileWise</div>
          <h2>Every journey,<br />professionally managed.</h2>
          <p>Keep vehicles, service records, maintenance and expenses organized in one premium workspace.</p>
        </div>
      </div>
      <div className="auth-panel">
      <div className="auth-card">
        <div className="mb-7 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-teal-500 text-white shadow-lg">
            <CarFront size={30} />
          </div>

          <h1 className="text-3xl font-bold text-blue-950">MileWise</h1>
          <p className="mt-2 text-sm text-slate-500">
            Your vehicle management companion.
          </p>
        </div>

        <h2 className="mb-5 text-xl font-semibold text-slate-800">
          Welcome Back
        </h2>

        {error && (
          <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-800 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-800 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-900 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Logging In..." : "Login"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="font-semibold text-blue-900 hover:underline"
          >
            Register
          </Link>
        </p>
      </div>
      </div>
    </div>
  );
}

export default Login;