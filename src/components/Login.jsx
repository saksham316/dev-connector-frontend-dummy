import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
console.log("VITE_APP_URL =", import.meta.env.VITE_APP_URL);

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSignup = () => {
    navigate("/signup");
  };

  const handleLogin = () => {
    try {
      setIsLoading(true);
      axios.post(`${import.meta.env.VITE_APP_URL}/login`, {
        email,
        password,
      });
      setIsLoading(false);
    } catch (error) {
      console.error(error?.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full h-full flex justify-center items-center">
      <div className="card w-96 bg-base-300 shadow-sm">
        <div className="card-body">
          <h2>Login</h2>
          <label className="input">
            <input
              type="text"
              className="grow"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label className="input">
            <input
              type="password"
              className="grow"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>

          <div className="mt-6">
            <button
              className="btn btn-primary btn-block"
              disabled={isLoading}
              onClick={handleLogin}
            >
              {isLoading ? "Logging..." : "Login"}
            </button>
            <button
              className="btn btn-primary btn-block mt-5"
              onClick={handleSignup}
            >
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
