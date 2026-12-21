import React from "react";
import "./Register.css";
import { useForm } from "react-hook-form";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Register() {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors }
  } = useForm();

  const registerLogics = (userdata) => {
    let users = [];

    try {
      const storedUsers = JSON.parse(
        localStorage.getItem("users") || "[]"
      );

      if (!Array.isArray(storedUsers)) {
        throw new Error("Invalid saved user data");
      }

      users = storedUsers;
    } catch (error) {
      toast.error("Unable to read saved users.");
      return;
    }

    const emailExists = users.some(
      (user) =>
        typeof user?.email === "string" &&
        user.email.trim().toLowerCase() ===
          userdata.email.trim().toLowerCase()
    );

    if (emailExists) {
      setError("email", {
        type: "manual",
        message: "Email already registered!"
      });

      toast.error("Email already registered!");
      return;
    }

    const nameExists = users.some(
      (user) =>
        typeof user?.name === "string" &&
        user.name.trim().toLowerCase() ===
          userdata.name.trim().toLowerCase()
    );

    if (nameExists) {
      setError("name", {
        type: "manual",
        message: "Username already exists!"
      });

      toast.error("Username already exists!");
      return;
    }

    try {
      users.push(userdata);
      localStorage.setItem("users", JSON.stringify(users));
    } catch (error) {
      toast.error("Unable to save registration.");
      return;
    }

    toast.success("Registration successful!");
    reset();
  };

  const onInvalid = () => {
    toast.error("Please correct the highlighted fields.");
  };

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="colored"
        closeOnClick
      />

      <form
  className="register-form"
  onSubmit={handleSubmit(registerLogics, onInvalid)}
  noValidate
>
        <h2>Registration Form</h2>

        {/* Username */}
        <label htmlFor="name">Username</label>
        <br />
        <input
          id="name"
          type="text"
          placeholder="Enter Username"
          {...register("name", {
            required: "Username is required",
            minLength: {
              value: 3,
              message: "Minimum 3 characters required"
            },
            maxLength: {
              value: 20,
              message: "Maximum 20 characters allowed"
            },
            pattern: {
              value: /^[a-zA-Z0-9_]+$/,
              message: "Only letters, numbers and underscores allowed"
            }
          })}
        />
        <br />
        {errors.name && (
          <span style={{ color: "red" }}>
            {errors.name.message}
          </span>
        )}
        <br /><br />

        {/* Password */}
        <label htmlFor="password">Password</label>
        <br />
        <input
          id="password"
          type="password"
          placeholder="Enter Password"
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 8,
              message: "Minimum 8 characters required"
            },
            pattern: {
              value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).+$/,
              message: "Include uppercase, lowercase, number and special character"
            }
          })}
        />
        <br />
        {errors.password && (
          <span style={{ color: "red" }}>
            {errors.password.message}
          </span>
        )}
        <br /><br />

        {/* Email */}
        <label htmlFor="email">Email</label>
        <br />
        <input
          id="email"
          type="email"
          placeholder="Enter Email Address"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Enter a valid email address"
            }
          })}
        />
        <br />
        {errors.email && (
          <span style={{ color: "red" }}>
            {errors.email.message}
          </span>
        )}
        <br /><br />

        {/* Phone number */}
        <label htmlFor="phone">Phone Number</label>
        <br />
        <input
          id="phone"
          type="tel"
          placeholder="Enter Phone Number"
          maxLength={10}
          {...register("phone", {
            required: "Phone number is required",
            pattern: {
              value: /^[6-9]\d{9}$/,
              message: "Enter a valid 10-digit Indian mobile number"
            }
          })}
        />
        <br />
        {errors.phone && (
          <span style={{ color: "red" }}>
            {errors.phone.message}
          </span>
        )}
        <br /><br />

        <button type="submit">Register</button>
      </form>
    </>
  );
}

export default Register;