import React from "react";
import "./Login.css";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";

// This component shows the login form and checks the user's details.
function Login({ onLogin }) {
  // This hook connects the form fields to React Hook Form and handles submission.
  const { register, handleSubmit } = useForm();

  // This hook lets the component move to another page after login.
  const navigate = useNavigate();

  // Check the submitted details against the users saved in the browser.
  const loginLogics = (loginData) => {
    const registeredUsers = JSON.parse(localStorage.getItem("users")) || [];

    const validUser = registeredUsers.find(
      (user) =>
        user.email === loginData.email &&
        user.password === loginData.password
    );

    if (validUser) {
      // Save the login and update the navbar immediately.
      localStorage.setItem("loggedInUser", JSON.stringify(validUser));
      onLogin(validUser);

      // Open the vegetarian menu after a successful login.
      navigate("/veg");
    } else {
      // Tell the user when the login details do not match.
      alert("Login failed. Check your email and password.");
    }
  };

  return (
    <main className="login-page">
      {/* Submit the form details to the login function. */}
      <form className="login-card" onSubmit={handleSubmit(loginLogics)}>
        <p className="login-brand">AURELIA</p>
        <h1 className="login-title">Welcome back</h1>
        <p className="login-subtitle">Log in to continue to the menu.</p>

        {/* Register the email field with React Hook Form. */}
        <label htmlFor="login-email">Email</label>
        <input
          id="login-email"
          type="email"
          placeholder="Enter your email"
          autoComplete="email"
          {...register("email", { required: true })}
        />

        {/* Register the password field with React Hook Form. */}
        <label htmlFor="login-password">Password</label>
        <input
          id="login-password"
          type="password"
          placeholder="Enter your password"
          autoComplete="current-password"
          {...register("password", { required: true })}
        />

        <button type="submit">Login</button>

        {/* Link new users to the account creation page. */}
        <p className="login-register-prompt">
          New to AURELIA?
          <Link className="login-register-link" to="/register">
            Create an account
          </Link>
        </p>
      </form>
    </main>
  );
}

export default Login;