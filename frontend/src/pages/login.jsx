  import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  FaArrowRight,
  FaEye,
  FaEyeSlash,
  FaLock,
  FaCheck,
  FaBolt,
  FaShieldAlt,
} from "react-icons/fa";

import API from "../services/api";
import "../styles/login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [loading, setLoading] = useState(false);

  const [errors, setErrors] = useState({});

  const navigate = useNavigate();

  // =========================
  // LOGIN
  // =========================

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = "Email address is required";
    } else if (
      !/\S+@\S+\.\S+/.test(email)
    ) {
      newErrors.email =
        "Enter a valid email address";
    }

    if (!password) {
      newErrors.password =
        "Password is required";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    try {
      setLoading(true);

      const response = await API.post(
        "/auth/login",
        {
          email: email.trim(),
          password,
        }
      );

      // Save JWT
      localStorage.setItem(
        "token",
        response.data.token
      );

      // Save user
      if (response.data.user) {
        localStorage.setItem(
          "user",
          JSON.stringify(response.data.user)
        );
      }

      toast.success(
        response.data?.message ||
          "Login successful"
      );

      navigate("/dashboard");

    } catch (error) {
      console.error("Login Error:", error);

      toast.error(
        error.response?.data?.message ||
          "Invalid email or password"
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login2026">

      {/* =================================
          LEFT BRANDING
      ================================= */}

      <section className="login2026-left">

        {/* BRAND */}

        <div className="login2026-brand">

          <div className="brand-mark">
            T
          </div>

          <span>Taskly</span>

        </div>

        {/* MAIN CONTENT */}

        <div className="login2026-content">

          <div className="live-badge">
            <span></span>
            PRODUCTIVITY WORKSPACE
          </div>

          <h1>
            Work smarter.
            <br />
            <em>Achieve more.</em>
          </h1>

          <p>
            A focused workspace to organize your
            tasks, manage priorities and turn your
            plans into progress.
          </p>

          {/* FEATURES */}

          <div className="login2026-points">

            <div className="login-point">

              <div className="point-icon">
                <FaCheck />
              </div>

              <div>
                <strong>
                  Simple task management
                </strong>

                <span>
                  Create, organize and complete
                  tasks effortlessly.
                </span>
              </div>

            </div>

            <div className="login-point">

              <div className="point-icon">
                <FaShieldAlt />
              </div>

              <div>
                <strong>
                  Secure authentication
                </strong>

                <span>
                  Your workspace stays protected.
                </span>
              </div>

            </div>

            <div className="login-point">

              <div className="point-icon">
                <FaBolt />
              </div>

              <div>
                <strong>
                  Stay productive
                </strong>

                <span>
                  Focus on important work every day.
                </span>
              </div>

            </div>

          </div>

        </div>

        {/* TECHNOLOGY */}

        <div className="login2026-bottom">

          <span>BUILT WITH</span>

          <div className="tech-pills">

            <span>React</span>
            <span>Node.js</span>
            <span>MongoDB</span>

          </div>

        </div>

      </section>


      {/* =================================
          RIGHT LOGIN
      ================================= */}

      <section className="login2026-right">

        <div className="login2026-card">

          {/* HEADER */}

          <div className="card-top">

            <div className="secure-icon">
              <FaLock />
            </div>

            <div>

              <span className="small-label">
                WELCOME BACK
              </span>

              <h2>
                Sign in to Taskly
              </h2>

            </div>

          </div>

          <p className="card-description">
            Continue where you left off.
            Enter your account details below.
          </p>


          {/* FORM */}

          <form onSubmit={handleSubmit}>

            {/* EMAIL */}

            <div className="field">

              <label>
                Email address
              </label>

              <div
                className={`modern-input ${
                  errors.email
                    ? "input-error"
                    : ""
                }`}
              >

                <span className="input-symbol">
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
                <small className="login-error">
                  {errors.email}
                </small>
              )}

            </div>


            {/* PASSWORD */}

            <div className="field">

              <div className="field-label">

                <label>
                  Password
                </label>

                <span>
                  Protected
                </span>

              </div>

              <div
                className={`password-field ${
                  errors.password
                    ? "input-error"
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
                  placeholder="Enter your password"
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
                  autoComplete="current-password"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(
                      (prev) => !prev
                    )
                  }
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? (
                    <FaEyeSlash />
                  ) : (
                    <FaEye />
                  )}
                </button>

              </div>

              {errors.password && (
                <small className="login-error">
                  {errors.password}
                </small>
              )}

            </div>


            {/* LOGIN BUTTON */}

            <button
              className="login2026-submit"
              type="submit"
              disabled={loading}
            >

              {loading ? (
                <span className="login-loading">
                  <span></span>
                  Signing you in...
                </span>
              ) : (
                <>
                  Continue to workspace
                  <FaArrowRight />
                </>
              )}

            </button>

          </form>


          {/* REGISTER */}

          <div className="login2026-or">
            <span>
              Don't have an account?
            </span>
          </div>

          <Link
            to="/register"
            className="login2026-register"
          >
            Create your account
            <FaArrowRight />
          </Link>


          {/* SECURITY */}

          <div className="login2026-security">

            <FaShieldAlt />

            <span>
              Secure sign-in · Your session is
              protected.
            </span>

          </div>

        </div>


        <p className="copyright">
          © 2026 Taskly · Personal productivity
          workspace
        </p>

      </section>

    </div>
  );
}

export default Login;