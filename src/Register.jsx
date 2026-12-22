import React from "react";
import "./Register.css";
import { useForm } from "react-hook-form";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// This component shows the registration form and saves new users.
function Register() {
  // This hook manages the form fields, validation, errors, and reset action.
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors }
  } = useForm();

  // Check the submitted details and save the new user if they are valid.
  const registerLogics = (userdata) => {
    let users = [];

    // Read the saved users from the browser and make sure the data is a list.
    try {
      const storedUsers = JSON.parse(
        localStorage.getItem("users") || "[]"
      );

      if (!Array.isArray(storedUsers)) {
        throw new Error("Invalid saved user data");
      }

      users = storedUsers;
    } catch (error) {
      // Stop registration if the saved user data cannot be read.
      toast.error("Unable to read saved users.");
      return;
    }

    // Check whether another account already uses this email.
    const emailExists = users.some(
      (user) =>
        typeof user?.email === "string" &&
        user.email.trim().toLowerCase() ===
          userdata.email.trim().toLowerCase()
    );

    if (emailExists) {
      // Show the email error beside the field and as a notification.
      setError("email", {
        type: "manual",
        message: "Email already registered!"
      });

      toast.error("Email already registered!");
      return;
    }

    // Check whether another account already uses this username.
    const nameExists = users.some(
      (user) =>
        typeof user?.name === "string" &&
        user.name.trim().toLowerCase() ===
          userdata.name.trim().toLowerCase()
    );

    if (nameExists) {
      // Show the username error beside the field and as a notification.
      setError("name", {
        type: "manual",
        message: "Username already exists!"
      });

      toast.error("Username already exists!");
      return;
    }

    // Add the new user to the saved list in the browser.
    try {
      users.push(userdata);
      localStorage.setItem("users", JSON.stringify(users));
    } catch (error) {
      // Stop and notify the user if the new account cannot be saved.
      toast.error("Unable to save registration.");
      return;
    }

    // Confirm registration and clear the form fields.
    toast.success("Registration successful!");
    reset();
  };

  // Show a message when the form fields fail validation.
  const onInvalid = () => {
    toast.error("Please correct the highlighted fields.");
  };

  return (
    <>
      {/* Display temporary messages about registration and validation. */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="colored"
        closeOnClick
      />

      {/* Validate the fields before calling the registration function. */}
      <form
        className="register-form"
        onSubmit={handleSubmit(registerLogics, onInvalid)}
        noValidate
      >
        <h2>Registration Form</h2>

        {/* Check the username's length and allowed characters. */}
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

        {/* Check that the password meets the required rules. */}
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

        {/* Check that the email is present and has a valid format. */}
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

        {/* Check that the phone number is a valid 10-digit Indian mobile number. */}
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