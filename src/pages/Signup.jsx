import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const [errors, setErrors] = useState({
    email: "",
    password: "",
    terms: "",
  });

  const isValidEmail = (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const handleSubmit = (e) => {
    e.preventDefault();

    const nextErrors = { email: "", password: "", terms: "" };

    if (!isValidEmail(email)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters.";
    }

    if (!acceptedTerms) {
      nextErrors.terms = "You must accept the terms and policies.";
    }

    setErrors(nextErrors);

    if (!Object.values(nextErrors).some(Boolean)) {
      console.log("Signup submitted:", {
        name,
        email,
        password,
        acceptedTerms,
      });

      // redirect to login page (UI only)
      navigate("/");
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
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-600 text-white text-xl font-bold shadow-lg">
          ✨
        </div>

        <h1 className="text-2xl font-semibold text-white text-center">
          Create Account
        </h1>
        <p className="text-sm text-white/80 text-center mt-1">
          Join us and get started
        </p>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>

          {/* Name */}
          <div>
            <label className="block text-sm text-white/90 mb-1">
              Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe"
              className="
                w-full rounded-lg px-4 py-2 text-gray-900
                bg-white/90 outline-none transition
                focus:ring-2 focus:ring-blue-500
              "
            />
          </div>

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
              className={`w-full rounded-lg px-4 py-2 text-gray-900 outline-none bg-white/90 transition focus:ring-2 ${
                errors.email ? "ring-red-400" : "focus:ring-blue-500"
              }`}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-200">
                {errors.email}
              </p>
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
              className={`w-full rounded-lg px-4 py-2 text-gray-900 outline-none bg-white/90 transition focus:ring-2 ${
                errors.password ? "ring-red-400" : "focus:ring-blue-500"
              }`}
            />
            {errors.password && (
              <p className="mt-1 text-sm text-red-200">
                {errors.password}
              </p>
            )}
          </div>

          {/* Terms & Policy */}
          <div>
            <label className="flex items-start gap-2 text-sm text-white/90 cursor-pointer">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => {
                  setAcceptedTerms(e.target.checked);
                  clearError("terms");
                }}
                className="mt-1 accent-blue-600"
              />
              <span>
                I agree to the{" "}
                <span className="underline hover:text-white">
                  Terms & Conditions
                </span>{" "}
                and{" "}
                <span className="underline hover:text-white">
                  Privacy Policy
                </span>
              </span>
            </label>
            {errors.terms && (
              <p className="mt-1 text-sm text-red-200">
                {errors.terms}
              </p>
            )}
          </div>

          {/* Sign Up Button */}
          <button
            type="submit"
            className="
              w-full rounded-lg bg-blue-600 py-2 text-white font-semibold
              shadow-lg transition-all duration-300
              hover:bg-blue-700 hover:shadow-xl hover:-translate-y-0.5
              active:translate-y-0
            "
          >
            Sign Up →
          </button>
        </form>

        {/* Footer */}
        <p className="mt-6 text-center text-sm text-white/80">
          Already have an account?{" "}
          <Link to="/" className="font-semibold text-white hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
