import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";

export default function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { signup, error, authLoading, loading } = useAuth();

  const isLoading = authLoading || loading; // combine loading states

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Wait for signup to complete
    const result = await signup(email, password, { name });
    if (result.success) {
      navigate("/signin"); // navigate only if signup succeeds
    } else {
      console.warn(result.error);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side Illustration */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-green-600 to-emerald-700 text-white flex-col justify-center items-center p-12">
        <div className="text-center">
          <span className="text-5xl">🏡</span>
          <h1 className="text-3xl font-bold mb-4">Seamless Property Browsing Platform</h1>
          <p className="text-lg max-w-md">
            Create your free account today and start exploring amazing properties tailored just for you.
          </p>
        </div>
      </div>

      {/* Right Side Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-white p-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-2 text-center">Create Your Account</h2>
          <p className="text-center text-gray-500 mb-6">Fill in your details to get started</p>

          {error && (
            <p className="text-red-600 bg-red-50 border border-red-200 px-4 py-2 rounded-lg text-center mb-4">
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <input
              type="password"
              placeholder="Password (min 6 characters)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            />

            <motion.button
              type="submit"
              disabled={isLoading}
              whileHover={{ scale: isLoading ? 1 : 1.02 }}
              whileTap={{ scale: isLoading ? 1 : 0.97 }}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg py-3 transition disabled:bg-gray-400"
            >
              {isLoading ? "Creating Account..." : "Sign Up"}
            </motion.button>
          </form>

          <p className="mt-6 text-center text-gray-600">
            Already have an account?{" "}
            <Link to="/signin" className="text-green-600 font-medium hover:underline">
              Sign In
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
