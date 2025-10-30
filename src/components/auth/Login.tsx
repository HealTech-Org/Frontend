
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Logging in with:", email, password);
  };

  return (
    <div className="flex min-h-screen">
      {/* LEFT SIDE - LOGIN FORM */}
      <div className="w-full md:w-1/2 flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
        <div className="w-full max-w-sm bg-white rounded-xl shadow-lg p-8">
          <h1 className="text-2xl font-bold text-center text-red-700 mb-6">
            ILLINOIS TECH
          </h1>

          <form onSubmit={handleLogin}>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1 text-left">
                Username
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                required
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-1 text-left">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-red-600 text-white py-2 rounded-md hover:bg-red-700 transition"
            >
              Sign In
            </button>
          </form>

          <div className="mt-4 text-center text-sm">
            <a href="#" className="text-blue-600 hover:underline">
              Forgot password?
            </a>
            <p className="mt-2">
              Don’t have an account?{" "}
              <Link to="/signup" className="text-blue-600 hover:underline">
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE - APP INFO */}
      <div className="hidden md:flex w-1/2 flex-col justify-center items-center bg-red-700 text-white p-10">
        <h2 className="text-3xl font-bold mb-6">Welcome to Health Tech</h2>
        <ul className="space-y-3 text-lg">
          <li>Simplify your reservations</li>
          <li> Book appointment with the doctors ease</li>
          <li>Track analytics in real-time</li>
          <li>Secure and fast services</li>
        </ul>
      </div>
    </div>
  );
}
