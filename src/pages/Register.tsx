import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { register } from "../services/authService";

function Register() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleRegister(
    e: React.FormEvent
  ) {
    e.preventDefault();

    try {
      const response = await register({
        username,
        email,
        password,
      });

      localStorage.setItem(
        "token",
        response.token
      );

      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Registration failed");
    }
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-[#141419] border border-[#1C1E22] rounded-3xl p-10">
        <h1 className="text-4xl font-bold text-white mb-2">
          Create Account
        </h1>

        <p className="text-[#696773] mb-8">
          Join CodeSage
        </p>

        <form
          onSubmit={handleRegister}
          className="space-y-6"
        >
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) =>
              setUsername(e.target.value)
            }
            className="w-full bg-black border border-[#1C1E22] rounded-2xl px-5 py-4 text-white"
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="w-full bg-black border border-[#1C1E22] rounded-2xl px-5 py-4 text-white"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            className="w-full bg-black border border-[#1C1E22] rounded-2xl px-5 py-4 text-white"
          />

          <button
            type="submit"
            className="w-full bg-[#819595] text-black font-semibold py-4 rounded-2xl"
          >
            Create Account
          </button>
        </form>

        <p className="text-[#696773] mt-6 text-center">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-[#819595]"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;