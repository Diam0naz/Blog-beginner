import React, { useState } from "react";
import { BsEyeFill, BsEyeSlash } from "react-icons/bs";
import useRegister from "../hooks/signIn";
import { Link } from "react-router-dom";

function Signin() {
  const [formData, setFormData] = useState({
    userName: "",
    name: "",
    email: "",
    phone: "",
    password: "",
    team_name: "",
  });
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState({});

  const { mutate: addUser, isPending } = useRegister();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
    }
  };

  const validateForm = () => {
    let newErrors = {};
    let isValid = true;

    if (!formData.name.trim()) {
      newErrors.name = "Name is required.";
      isValid = false;
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid.";
      isValid = false;
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required.";
      isValid = false;
    } else if (!/^\d{10,15}$/.test(formData.phone)) {
      newErrors.phone = "Phone number is invalid (10-15 digits).";
      isValid = false;
    }
    if (!formData.userName.trim()) {
      newErrors.userName = "Username is required.";
      isValid = false;
    }
    if (!formData.password.trim()) {
      newErrors.password = "Password is required.";
      isValid = false;
    } else if (
      !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(
        formData.password
      )
    ) {
      newErrors.password =
        "Min 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special character";
      isValid = false;
    }
    if (!formData.team_name.trim()) {
      newErrors.team_name = "Team is required.";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    addUser({
      name: formData.name,
      email: formData.email,
      password: formData.password,
      team_name: formData.team_name,
    });
  };

  if (isPending)
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="flex items-center gap-2 text-xl font-light text-stone-500">
          Creating account
          <div className="animate-spin size-8 rounded-full border-4 border-stone-200 border-t-stone-500" />
        </div>
      </div>
    );

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 py-10">
      <div className="w-full max-w-sm p-8 bg-white rounded-2xl shadow-md">
        <h2 className="text-3xl font-extralight text-stone-600 mb-6 text-center">
          Create account
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            { id: "name-input", label: "Name", name: "name", type: "text", autoComplete: "name" },
            { id: "email-input", label: "Email", name: "email", type: "email", autoComplete: "email" },
            { id: "userName-input", label: "Username", name: "userName", type: "text", autoComplete: "username" },
            { id: "phone-input", label: "Phone", name: "phone", type: "tel", autoComplete: "tel" },
          ].map(({ id, label, name, type, autoComplete }) => (
            <div key={name} className="flex flex-col gap-1.5">
              <label htmlFor={id} className="text-sm font-medium text-gray-700">
                {label}
              </label>
              <input
                id={id}
                type={type}
                name={name}
                autoComplete={autoComplete}
                value={formData[name]}
                onChange={handleChange}
                className={`h-10 px-3 rounded-lg border ${
                  errors[name] ? "border-red-400" : "border-gray-300"
                } focus:outline-none focus:ring-2 focus:ring-stone-300`}
              />
              {errors[name] && <p className="text-red-500 text-sm">{errors[name]}</p>}
            </div>
          ))}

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
              autoComplete="new-password"
              value={formData.password}
              onChange={handleChange}
              className={`h-10 px-3 rounded-lg border ${
                errors.password ? "border-red-400" : "border-gray-300"
              } focus:outline-none focus:ring-2 focus:ring-stone-300`}
            />
            {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="team-input" className="text-sm font-medium text-gray-700">
              Team
            </label>
            <select
              id="team-input"
              name="team_name"
              value={formData.team_name}
              onChange={handleChange}
              className={`h-10 px-3 rounded-lg border ${
                errors.team_name ? "border-red-400" : "border-gray-300"
              } focus:outline-none focus:ring-2 focus:ring-stone-300`}>
              <option value="" disabled>Select a team</option>
              <option value="Titans">Titans</option>
              <option value="Phoenix">Phoenix</option>
              <option value="404">404</option>
              <option value="Pull Request">Pull Request</option>
              <option value="Elon">Elon</option>
            </select>
            {errors.team_name && <p className="text-red-500 text-sm">{errors.team_name}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-stone-600 text-white py-2.5 rounded-lg hover:bg-stone-700 transition-colors duration-200 font-light">
            Create account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Already have an account?{" "}
          <Link to="/login" className="text-stone-600 hover:underline font-medium">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Signin;
