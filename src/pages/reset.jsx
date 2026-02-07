import { useState } from "react";
import { Link } from "react-router-dom";

export default function Reset() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const isValidEmail = (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!isValidEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    setSuccess(true);

    // UI only – no real email is sent
    console.log("Password reset requested for:", email);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white/20 backdrop-blur-xl shadow-2xl border border-white/20 p-8">

        {/* Icon */}
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-600 text-white text-xl font-bold shadow-lg">
          🔑
        </div>

        <h1 className="text-2xl font-semibold text-white text-center">
          Reset Password
        </h1>
        <p className="text-sm text-white/80 text-center mt-1">
          Enter your email to reset your password
        </p>

        {!success ? (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
            <div>
              <label className="block text-sm text-white/90 mb-1">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                placeholder="you@example.com"
                className={`w-full rounded-lg px-4 py-2 text-gray-900 outline-none bg-white/90 transition focus:ring-2 ${
                  error ? "ring-red-400" : "focus:ring-blue-500"
                }`}
              />
              {error && (
                <p className="mt-1 text-sm text-red-200">
                  {error}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="
                w-full rounded-lg bg-blue-600 py-2 text-white font-semibold
                shadow-lg transition-all duration-300
                hover:bg-blue-700 hover:shadow-xl hover:-translate-y-0.5
                active:translate-y-0
              "
            >
              Send Reset Link →
            </button>
          </form>
        ) : (
          <div className="mt-6 text-center">
            <p className="text-green-200 text-sm">
              If this email exists, a reset link has been sent.
            </p>
          </div>
        )}

        <p className="mt-6 text-center text-sm text-white/80">
          Remember your password?{" "}
          <Link to="/" className="font-semibold text-white hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
