import axios from "axios";
import React, { useState } from "react";

const Login = () => {
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const results = await axios.post("/login", {
        emailId,
        password,
      });
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="flex justify-center my-10">
      <div className="card bg-base-300 w-96 shadow-sm">
        <div className="card-body ">
          <h2 className="card-title">Login</h2>
          <div>
            <div className="fieldset-legend">Email ID</div>
            <input type="text" className="input" />
          </div>
          <input
            type="text"
            className="grow input-bordered w-full"
            value={emailId}
            onChange={(e) => {
              setEmailId(e.target.value);
            }}
          />

          <div>
            <div className="fieldset-legend">Password</div>
            <input
              type="password"
              className="input"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
              }}
            />
          </div>
          <input type="text" className="grow input-bordered w-full " />
          <div className="card-actions justify-center">
            <button className="btn btn-primary" onClick={handleLogin}>
              Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
