import { useState } from "react";
import { Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({ email: "", password: "" });

  const isValidEmail = (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const handleSubmit = (e) => {
    e.preventDefault();

    const nextErrors = { email: "", password: "" };

    if (!isValidEmail(email)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters.";
    }

    setErrors(nextErrors);

    if (!Object.values(nextErrors).some(Boolean)) {
      console.log("Login submitted:", { email, password });
    }
  };

  const clearError = (field) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white/20 backdrop-blur-xl shadow-2xl border border-white/20 p-8">

        {/* Icon */}
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-600 text-white text-xl shadow-lg">
          🔒
        </div>

        <h1 className="text-2xl font-semibold text-white text-center">
          Welcome Back
        </h1>
        <p className="text-sm text-white/80 text-center mt-1">
          Sign in to your account
        </p>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>

          {/* Email */}
          <div>
            <label className="block text-sm text-white/90 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                clearError("email");
              }}
              placeholder="you@example.com"
              className={`w-full rounded-lg px-4 py-2 text-gray-900 bg-white/90 outline-none focus:ring-2 transition ${
                errors.email ? "ring-red-400" : "focus:ring-blue-500"
              }`}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-200">{errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm text-white/90 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                clearError("password");
              }}
              placeholder="At least 6 characters"
              className={`w-full rounded-lg px-4 py-2 text-gray-900 bg-white/90 outline-none focus:ring-2 transition ${
                errors.password ? "ring-red-400" : "focus:ring-blue-500"
              }`}
            />
            {errors.password && (
              <p className="mt-1 text-sm text-red-200">{errors.password}</p>
            )}
          </div>

          {/* Forgot password (CORRECT POSITION) */}
          <div className="text-right">
            <Link
              to="/reset"
              className="text-sm text-white/80 hover:text-white hover:underline transition"
            >
              Forgot password?
            </Link>
          </div>

          {/* Sign in button */}
          <button
            type="submit"
            className="
              w-full rounded-lg bg-blue-600 py-2 text-white font-semibold
              shadow-lg transition-all duration-300
              hover:bg-blue-700 hover:shadow-xl hover:-translate-y-0.5
              active:translate-y-0
            "
          >
            Sign In →
          </button>
        </form>

        {/* Divider */}
        <div className="my-6 flex items-center gap-4">
          <div className="flex-1 h-px bg-white/30"></div>
          <span className="text-white/60 text-sm">or</span>
          <div className="flex-1 h-px bg-white/30"></div>
        </div>

        {/* Social Buttons */}
        <div className="space-y-3">

          {/* Google */}
          <button
            type="button"
            onClick={() => alert("Google sign-in UI only")}
            className="
              group w-full flex items-center justify-center gap-3 px-4 py-2
              bg-white/90 rounded-lg text-gray-700
              shadow-sm transition-all duration-300
              hover:bg-white hover:shadow-lg hover:-translate-y-0.5
              active:translate-y-0
            "
          >
            <svg
              className="w-5 h-5 transition-transform duration-300 group-hover:scale-110"
              viewBox="0 0 24 24"
            >
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            <span>Continue with Google</span>
          </button>

          {/* GitHub */}
          <button
            type="button"
            onClick={() => alert("GitHub sign-in UI only")}
            className="
              group w-full flex items-center justify-center gap-3 px-4 py-2
              bg-white/90 rounded-lg text-gray-700
              shadow-sm transition-all duration-300
              hover:bg-white hover:shadow-lg hover:-translate-y-0.5
              active:translate-y-0
            "
          >
            <svg
              className="w-5 h-5 transition-transform duration-300 group-hover:scale-110"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.1.66-.22.66-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.1-1.46-1.1-1.46-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.08 2.91.83.1-.65.35-1.08.64-1.33-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.5 9.5 0 0112 6.84c.85 0 1.7.11 2.5.33 1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.86v2.75c0 .27.16.59.67.48A10 10 0 0022 12c0-5.52-4.48-10-10-10z"/>
            </svg>
            <span>Continue with GitHub</span>
          </button>
        </div>

        {/* Footer link */}
        <p className="mt-6 text-center text-sm text-white/80">
          Don't have an account?{" "}
          <Link to="/signup" className="font-semibold text-white hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
