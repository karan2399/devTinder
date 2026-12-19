import axios from "axios";
import { useState } from "react";
import { BASE_URL } from "../utils/constant";
import { useDispatch } from "react-redux";
import { addUser } from "../redux/slices/userSlice";
import { useNavigate } from "react-router";

const Login = () => {
  const [emailId, setEmailId] = useState("john@gmail.com");
  const [password, setPassword] = useState("john@123");
  const [error, setError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const results = await axios.post(
        BASE_URL + "login",
        {
          emailId,
          password,
        },
        {
          withCredentials: true,
        },
      );
      if (results) {
        dispatch(addUser(results?.data?.data));
        navigate("/");
      }
    } catch (err) {
      setError(err?.response?.data);
    }
  };

  const handleRegister = () => {
    navigate("/register");
  };

  return (
    <main className="flex min-h-[calc(100dvh-8rem)] items-center justify-center bg-gradient-to-br from-primary/10 via-base-200 to-accent/10 px-4 py-10 sm:px-6">
      <div className="card w-full max-w-md border border-base-content/10 bg-base-100 shadow-xl">
        <div className="card-body p-6 sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Welcome back
          </p>
          <h1 className="card-title text-3xl">Login to DevTinder</h1>
          <p className="text-sm text-base-content/65">
            Sign in to continue meeting developers.
          </p>
          <label className="form-control mt-3">
            <span className="label-text mb-2 font-medium">Email address</span>
            <input
              type="email"
              className="input input-bordered w-full"
              value={emailId}
              onChange={(e) => setEmailId(e.target.value)}
            />
          </label>
          <label className="form-control">
            <span className="label-text mb-2 font-medium">Password</span>
            <input
              type="password"
              className="input input-bordered w-full"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>

          {error && (
            <div className="alert alert-error mt-2" role="alert">
              <span>{error}</span>
            </div>
          )}

          <div className="card-actions mt-3 flex-col sm:flex-row">
            <button
              className="btn btn-primary w-full sm:flex-1"
              onClick={handleLogin}>
              Login
            </button>
            <button
              className="btn btn-outline btn-secondary w-full sm:flex-1"
              onClick={handleRegister}>
              Register
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Login;
