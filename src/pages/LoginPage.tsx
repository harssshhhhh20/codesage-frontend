import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login as loginApi } from "../services/authService";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await loginApi({
        email,
        password,
      });

      login(response.token);

      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Invalid credentials");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-[#141419] border border-[#1C1E22] rounded-3xl p-10">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white">
            Welcome Back
          </h1>

          <p className="mt-2 text-[#696773]">
            Sign in to continue using CodeSage
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          <div>
            <label className="block text-[#B1B6A6] mb-2">
              Email
            </label>

            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              className="
                w-full
                bg-black
                border border-[#1C1E22]
                rounded-2xl
                px-5 py-4
                text-white
                outline-none
                focus:border-[#819595]
              "
            />
          </div>

          <div>
            <label className="block text-[#B1B6A6] mb-2">
              Password
            </label>

            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              className="
                w-full
                bg-black
                border border-[#1C1E22]
                rounded-2xl
                px-5 py-4
                text-white
                outline-none
                focus:border-[#819595]
              "
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="
              w-full
              py-4
              rounded-2xl
              bg-[#819595]
              text-black
              font-semibold
              hover:opacity-90
              transition-all
              disabled:opacity-50
            "
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <p className="text-center text-[#696773] mt-6">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-[#819595] hover:text-white"
          >
            Create Account
          </Link>
        </p>
      </div>
    </div>
  );
}