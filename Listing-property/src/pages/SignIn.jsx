import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // Added loading from context
  const { login, error, authLoading, loading } = useAuth();
  const isLoading = authLoading || loading; // combine both states

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Wait for login to complete before navigating
    const result = await login(email, password);
    if (result.success) {
      navigate("/"); // navigate only if login succeeds
    } else {
      console.warn(result.error);
    }
  };

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-green-600 to-emerald-700 text-white flex-col justify-center items-center p-12">
        <span className="text-5xl">🏡</span>
        <h1 className="text-3xl font-bold mb-4">Welcome Back!</h1>
        <p className="text-lg max-w-md">
          Please log in to stay connected and access your account
        </p>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center bg-white p-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Login to your account
          </h2>

          {error && (
            <p className="text-red-600 bg-red-50 border border-red-200 px-4 py-2 rounded-lg text-center mb-4">
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            />

            <div className="flex justify-between items-center text-sm">
              <Link
                to="/forgot-password"
                className="text-green-600 hover:underline"
              >
                Forgot your password?
              </Link>
            </div>

            <motion.button
              type="submit"
              disabled={isLoading}
              whileHover={{ scale: isLoading ? 1 : 1.02 }}
              whileTap={{ scale: isLoading ? 1 : 0.97 }}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg py-3 transition disabled:bg-gray-400"
            >
              {isLoading ? "Signing In..." : "Sign In"}
            </motion.button>
          </form>

          <p className="mt-6 text-center text-gray-600">
            Don’t have an account?{" "}
            <Link
              to="/signup"
              className="text-green-600 font-medium hover:underline"
            >
              Sign Up
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
