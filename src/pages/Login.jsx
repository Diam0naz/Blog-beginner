import React, { useState } from "react";
import { BsEyeFill, BsEyeSlash } from "react-icons/bs";
import uselogin from "../hooks/login";
import { Link } from "react-router-dom";

function Login() {
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState({});
  const [userData, setUserData] = useState({ email: "", password: "" });

  const { mutate: userCheck, isPending, isError, error, reset } = uselogin();

  const validUser = () => {
    let newError = {};
    let isValid = true;

    if (!userData.email.trim()) {
      newError.email = "Email is required";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(userData.email)) {
      newError.email = "Please enter a valid email";
      isValid = false;
    }

    if (!userData.password.trim()) {
      newError.password = "Password is required";
      isValid = false;
    }

    setErrors(newError);
    return isValid;
  };

  const handleChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
    }
  };

  const handleForm = (e) => {
    e.preventDefault();
    if (validUser()) userCheck(userData);
  };

  if (isPending)
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="flex items-center gap-2 text-xl font-light text-stone-500">
          Signing in
          <div className="animate-spin size-8 rounded-full border-4 border-stone-200 border-t-stone-500" />
        </div>
      </div>
    );

  if (isError)
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4">
        <h1 className="text-2xl font-light text-red-400">{error.name}</h1>
        <p className="text-lg font-light text-red-400">{error.message}</p>
        <button
          onClick={reset}
          className="px-6 py-2 rounded-xl bg-stone-600 text-white hover:bg-stone-700 transition-colors">
          Try again
        </button>
      </div>
    );

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-sm p-8 bg-white rounded-2xl shadow-md">
        <h2 className="text-3xl font-extralight text-stone-600 mb-6 text-center">
          Sign in
        </h2>
        <form onSubmit={handleForm} className="space-y-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="email-input" className="text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              name="email"
              id="email-input"
              autoComplete="email"
              onChange={handleChange}
              value={userData.email}
              className={`h-10 px-3 rounded-lg border ${
                errors.email ? "border-red-400" : "border-gray-300"
              } focus:outline-none focus:ring-2 focus:ring-stone-300`}
            />
            {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor="password-input" className="text-sm font-medium text-gray-700">
                Password
              </label>
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="text-stone-400 hover:text-stone-600">
                {showPass ? <BsEyeSlash /> : <BsEyeFill />}
              </button>
            </div>
            <input
              type={showPass ? "text" : "password"}
              name="password"
              id="password-input"
              autoComplete="current-password"
              onChange={handleChange}
              value={userData.password}
              className={`h-10 px-3 rounded-lg border ${
                errors.password ? "border-red-400" : "border-gray-300"
              } focus:outline-none focus:ring-2 focus:ring-stone-300`}
            />
            {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-stone-600 text-white py-2.5 rounded-lg hover:bg-stone-700 transition-colors duration-200 font-light">
            Sign in
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Don't have an account?{" "}
          <Link to="/signin" className="text-stone-600 hover:underline font-medium">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
