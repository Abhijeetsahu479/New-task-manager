import { toast } from "react-toastify";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaArrowRight,
  FaCheck,
  FaEye,
  FaEyeSlash,
  FaLock,
  FaRegCheckCircle,
  FaUser,
} from "react-icons/fa";

import API from "../services/api";
import "../styles/register.css";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // =========================
  // PASSWORD STRENGTH
  // =========================

  const getPasswordStrength = () => {
    if (!password) {
      return {
        label: "",
        width: "0%",
        level: "",
      };
    }

    if (password.length < 6) {
      return {
        label: "Weak password",
        width: "30%",
        level: "weak",
      };
    }

    if (
      password.length >= 8 &&
      /[A-Z]/.test(password) &&
      /[0-9]/.test(password)
    ) {
      return {
        label: "Strong password",
        width: "100%",
        level: "strong",
      };
    }

    return {
      label: "Good password",
      width: "65%",
      level: "good",
    };
  };

  const passwordStrength =
    getPasswordStrength();

  // =========================
  // SUBMIT
  // =========================

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Full name is required";
    }

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/\S+@\S+\.\S+/.test(email)
    ) {
      newErrors.email =
        "Enter a valid email address";
    }

    if (!password) {
      newErrors.password =
        "Password is required";
    } else if (password.length < 6) {
      newErrors.password =
        "Password must contain at least 6 characters";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword =
        "Please confirm your password";
    } else if (
      password !== confirmPassword
    ) {
      newErrors.confirmPassword =
        "Passwords do not match";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    try {
      setLoading(true);

      const response = await API.post(
        "/auth/register",
        {
          name: name.trim(),
          email: email.trim(),
          password,
        }
      );

      toast.success(
        response.data?.message ||
          "Account created successfully"
      );

      navigate("/");
    } catch (error) {
      console.error(
        "Registration Error:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register2026">

      {/* =================================
          LEFT BRAND SECTION
      ================================= */}

      <section className="register2026-left">

        <div className="register-brand">

          <div className="register-brand-logo">
            T
          </div>

          <span>Taskly</span>

        </div>

        <div className="register-left-content">

          <div className="register-badge">
            <span></span>
            START YOUR PRODUCTIVITY JOURNEY
          </div>

          <h1>
            Build better habits.
            <br />
            <em>Get more done.</em>
          </h1>

          <p>
            Create your personal workspace and
            turn everyday tasks into meaningful
            progress.
          </p>

          <div className="register-features">

            <div className="register-feature">

              <div>
                <FaCheck />
              </div>

              <span>
                Organize tasks in one place
              </span>

            </div>

            <div className="register-feature">

              <div>
                <FaCheck />
              </div>

              <span>
                Track your daily progress
              </span>

            </div>

            <div className="register-feature">

              <div>
                <FaCheck />
              </div>

              <span>
                Secure JWT authentication
              </span>

            </div>

          </div>

        </div>

        <div className="register-tech">

          <span>POWERED BY</span>

          <div>
            <b>React</b>
            <b>Node.js</b>
            <b>MongoDB</b>
          </div>

        </div>

      </section>

      {/* =================================
          REGISTER FORM
      ================================= */}

      <section className="register2026-right">

        <div className="register-card">

          <div className="register-card-header">

            <div className="register-user-icon">
              <FaUser />
            </div>

            <div>

              <span>
                GET STARTED
              </span>

              <h2>
                Create your account
              </h2>

            </div>

          </div>

          <p className="register-description">
            Join Taskly and start organizing
            your work today.
          </p>

          <form onSubmit={handleSubmit}>

            {/* NAME */}

            <div className="register-field">

              <label>
                Full name
              </label>

              <div
                className={`register-input ${
                  errors.name
                    ? "has-error"
                    : ""
                }`}
              >

                <FaUser />

                <input
                  type="text"
                  placeholder="Abhijeet Sahu"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);

                    if (errors.name) {
                      setErrors((prev) => ({
                        ...prev,
                        name: "",
                      }));
                    }
                  }}
                  autoComplete="name"
                />

              </div>

              {errors.name && (
                <small className="register-error">
                  {errors.name}
                </small>
              )}

            </div>

            {/* EMAIL */}

            <div className="register-field">

              <label>
                Email address
              </label>

              <div
                className={`register-input ${
                  errors.email
                    ? "has-error"
                    : ""
                }`}
              >

                <span className="email-symbol">
                  @
                </span>

                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);

                    if (errors.email) {
                      setErrors((prev) => ({
                        ...prev,
                        email: "",
                      }));
                    }
                  }}
                  autoComplete="email"
                />

              </div>

              {errors.email && (
                <small className="register-error">
                  {errors.email}
                </small>
              )}

            </div>

            {/* PASSWORD */}

            <div className="register-field">

              <div className="register-label-row">

                <label>
                  Password
                </label>

                {passwordStrength.label && (
                  <span
                    className={`password-label ${passwordStrength.level}`}
                  >
                    {passwordStrength.label}
                  </span>
                )}

              </div>

              <div
                className={`register-input ${
                  errors.password
                    ? "has-error"
                    : ""
                }`}
              >

                <FaLock />

                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);

                    if (errors.password) {
                      setErrors((prev) => ({
                        ...prev,
                        password: "",
                      }));
                    }
                  }}
                  autoComplete="new-password"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(
                      (prev) => !prev
                    )
                  }
                >
                  {showPassword ? (
                    <FaEyeSlash />
                  ) : (
                    <FaEye />
                  )}
                </button>

              </div>

              {password && (
                <div className="strength-bar">

                  <div
                    className={`strength-fill ${passwordStrength.level}`}
                    style={{
                      width:
                        passwordStrength.width,
                    }}
                  />

                </div>
              )}

              {errors.password && (
                <small className="register-error">
                  {errors.password}
                </small>
              )}

            </div>

            {/* CONFIRM PASSWORD */}

            <div className="register-field">

              <label>
                Confirm password
              </label>

              <div
                className={`register-input ${
                  errors.confirmPassword
                    ? "has-error"
                    : ""
                } ${
                  confirmPassword &&
                  password === confirmPassword
                    ? "is-valid"
                    : ""
                }`}
              >

                <FaLock />

                <input
                  type={
                    showConfirmPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(
                      e.target.value
                    );

                    if (
                      errors.confirmPassword
                    ) {
                      setErrors((prev) => ({
                        ...prev,
                        confirmPassword: "",
                      }));
                    }
                  }}
                  autoComplete="new-password"
                />

                {confirmPassword &&
                  password ===
                    confirmPassword && (
                    <FaCheck className="valid-icon" />
                  )}

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(
                      (prev) => !prev
                    )
                  }
                >
                  {showConfirmPassword ? (
                    <FaEyeSlash />
                  ) : (
                    <FaEye />
                  )}
                </button>

              </div>

              {errors.confirmPassword && (
                <small className="register-error">
                  {errors.confirmPassword}
                </small>
              )}

            </div>

            {/* BUTTON */}

            <button
              className="register-submit"
              type="submit"
              disabled={loading}
            >
              {loading ? (
                "Creating account..."
              ) : (
                <>
                  Create account
                  <FaArrowRight />
                </>
              )}
            </button>

          </form>

          {/* LOGIN */}

          <div className="already-account">
            <span>
              Already have an account?
            </span>

            <Link to="/">
              Sign in
            </Link>
          </div>

          {/* SECURITY */}

          <div className="register-security">

            <FaRegCheckCircle />

            <span>
              Your account is protected with
              secure authentication.
            </span>

          </div>

        </div>

        <p className="register-copyright">
          © 2026 Taskly · Personal productivity
          workspace
        </p>

      </section>

    </div>
  );
}

export default Register;