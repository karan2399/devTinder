import axios from "axios";
import { useState } from "react";
import { BASE_URL } from "../utils/constant";

const Register = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [emailId, setEmail] = useState("");
  const [about, setAbout] = useState("");
  const [password, setPassword] = useState("");
  const [gender, setGender] = useState("");

  const handleRegister = async () => {
    try {
      const user = {
        firstName,
        lastName,
        emailId,
        about,
        password,
        gender,
      };
      const response = await axios.post(BASE_URL + "signup", user, {
        withCredentials: true,
      });
      console.log(response);
    } catch (err) {}
  };
  return (
    <main className="flex min-h-[calc(100dvh-8rem)] items-center justify-center bg-gradient-to-br from-primary/10 via-base-200 to-accent/10 px-4 py-8 sm:px-6 sm:py-10">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-base-content/10 bg-base-100 shadow-2xl lg:grid-cols-[0.85fr_1.15fr]">
        <section className="flex flex-col justify-between bg-primary p-8 text-primary-content sm:p-10">
          <div>
            <span className="badge badge-outline border-primary-content/40 text-primary-content">
              DevTinder
            </span>
            <h1 className="mt-8 text-3xl font-bold leading-tight sm:text-4xl">
              Make your next connection count.
            </h1>
            <p className="mt-4 leading-relaxed text-primary-content/80">
              Meet developers, share what you’re building, and find people who
              are excited to create together.
            </p>
          </div>
          <p className="mt-10 text-sm text-primary-content/70">
            Your developer community starts here.
          </p>
        </section>

        <section className="p-6 sm:p-10">
          <div className="mb-7">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Get started
            </p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
              Create your account
            </h2>
            <p className="mt-2 text-sm text-base-content/60">
              Add a few details to introduce yourself to the community.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="form-control">
              <span className="label-text mb-2 font-medium">First name</span>
              <input
                type="text"
                className="input input-bordered w-full"
                placeholder="John"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
            </label>

            <label className="form-control">
              <span className="label-text mb-2 font-medium">Last name</span>
              <input
                type="text"
                className="input input-bordered w-full"
                placeholder="Doe"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </label>

            <label className="form-control sm:col-span-2">
              <span className="label-text mb-2 font-medium">Email</span>
              <input
                type="email"
                className="input input-bordered w-full"
                placeholder="you@example.com"
                value={emailId}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>

            <label className="form-control sm:col-span-2">
              <span className="label-text mb-2 font-medium">Password</span>
              <input
                type="password"
                className="input input-bordered w-full"
                value={password}
                placeholder="Choose a strong password"
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>

            <label className="form-control">
              <span className="label-text mb-2 font-medium">Gender</span>
              <select
                className="select select-bordered w-full"
                value={gender}
                onChange={() => setGender()}>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="others">Others</option>
              </select>
            </label>

            <label className="form-control">
              <span className="label-text mb-2 font-medium">About you</span>
              <input
                type="text"
                className="input input-bordered w-full"
                value={about}
                placeholder="A short introduction"
                onChange={(e) => setAbout(e.target.value)}
              />
            </label>
          </div>

          <button
            className="btn btn-primary mt-7 w-full rounded-xl"
            onClick={handleRegister}>
            Create account
          </button>
        </section>
      </div>
    </main>
  );
};

export default Register;
