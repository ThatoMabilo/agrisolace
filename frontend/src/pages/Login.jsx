import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import api from "../api/axios";

import "./Login.css";

const PROVINCES = [
  "Eastern Cape",
  "Free State",
  "Gauteng",
  "KwaZulu-Natal",
  "Limpopo",
  "Mpumalanga",
  "Northern Cape",
  "North West",
  "Western Cape",
];

const ROLES = ["Farmer", "Supplier"];

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const initialTab =
    searchParams.get("tab") === "register" ? "register" : "signin";
  const [activeTab, setActiveTab] = useState(initialTab);
  const [signinForm, setSigninForm] = useState({ username: "", password: "" });
  const [registerForm, setRegisterForm] = useState({
    name: "",
    surname: "",
    username: "",
    province: "",
    town: "",
    contact: "",
    password: "",
    role: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignin = async (e) => {
    e.preventDefault();
    setError("");

    if (!signinForm.username || !signinForm.password) {
      setError("Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      const response = await api.post("/auth/login", {
        username: signinForm.username,
        password: signinForm.password,
      });

      const { token, username, province, town } = response.data;

      localStorage.setItem("dss_token", token);
      localStorage.setItem("dss_logged_in", "true");
      localStorage.setItem("dss_username", username);
      localStorage.setItem("dss_province", province);
      localStorage.setItem("dss_town", town);

      navigate("/dashboard");
    } catch (err) {
      const message =
        err.response?.data?.message ||
        "Something went wrong. Please try again.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    if (
      !registerForm.name ||
      !registerForm.surname ||
      !registerForm.username ||
      !registerForm.province ||
      !registerForm.town ||
      !registerForm.contact ||
      !registerForm.password ||
      !registerForm.role
    ) {
      setError("Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      const response = await api.post("/auth/register", {
        name: registerForm.name,
        surname: registerForm.surname,
        username: registerForm.username,
        password: registerForm.password,
        contact: registerForm.contact,
        province: registerForm.province,
        town: registerForm.town,
        role: registerForm.role,
      });

      const { token, username, province, town } = response.data;

      localStorage.setItem("dss_token", token);
      localStorage.setItem("dss_logged_in", "true");
      localStorage.setItem("dss_username", username);
      localStorage.setItem("dss_province", province);
      localStorage.setItem("dss_town", town);

      navigate("/dashboard");
    } catch (err) {
      const message =
        err.response?.data?.message ||
        "Something went wrong. Please try again.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-screen">
      <div className="topbar">
        <span className="logo">AgriSolace</span>
        <button className="back-btn" onClick={() => navigate("/")}>
          ← Back to home
        </button>
      </div>

      <div className="login-center">
        <div className="card">
          <h2>Welcome!</h2>
          <p className="card-subtitle">
            Sign in to your account or create a new one
          </p>

          <div className="tabs">
            <button
              className={`tab ${activeTab === "signin" ? "active" : ""}`}
              onClick={() => {
                setActiveTab("signin");
                setError("");
              }}
            >
              Sign in
            </button>
            <button
              className={`tab ${activeTab === "register" ? "active" : ""}`}
              onClick={() => {
                setActiveTab("register");
                setError("");
              }}
            >
              Register
            </button>
          </div>

          {error && <p className="error">{error}</p>}

          {activeTab === "signin" ? (
            <form onSubmit={handleSignin}>
              <div className="field">
                <label>Username</label>
                <input
                  type="text"
                  placeholder="Enter your username"
                  value={signinForm.username}
                  onChange={(e) =>
                    setSigninForm({ ...signinForm, username: e.target.value })
                  }
                />
              </div>
              <div className="field">
                <label>Password</label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={signinForm.password}
                  onChange={(e) =>
                    setSigninForm({ ...signinForm, password: e.target.value })
                  }
                />
              </div>
              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? "Signing in..." : "Sign in"}
              </button>
              <p className="switch-tab">
                Don't have an account?{" "}
                <span onClick={() => setActiveTab("register")}>
                  Register here
                </span>
              </p>
            </form>
          ) : (
            <form onSubmit={handleRegister}>
              <div className="field">
                <label>Name</label>
                <input
                  type="text"
                  placeholder="Your first name"
                  value={registerForm.name}
                  onChange={(e) =>
                    setRegisterForm({
                      ...registerForm,
                      name: e.target.value,
                    })
                  }
                />
              </div>
              <div className="field">
                <label>Surname</label>
                <input
                  type="text"
                  placeholder="Your surname"
                  value={registerForm.surname}
                  onChange={(e) =>
                    setRegisterForm({
                      ...registerForm,
                      surname: e.target.value,
                    })
                  }
                />
              </div>
              <div className="field">
                <label>Username</label>
                <input
                  type="text"
                  placeholder="Choose a username"
                  value={registerForm.username}
                  onChange={(e) =>
                    setRegisterForm({
                      ...registerForm,
                      username: e.target.value,
                    })
                  }
                />
              </div>
              <div className="field">
                <label>Province</label>
                <select
                  value={registerForm.province}
                  onChange={(e) =>
                    setRegisterForm({
                      ...registerForm,
                      province: e.target.value,
                    })
                  }
                >
                  <option value="">Select your province</option>
                  {PROVINCES.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label>Town / City</label>
                <input
                  type="text"
                  placeholder="e.g. Stellenbosch"
                  value={registerForm.town}
                  onChange={(e) =>
                    setRegisterForm({ ...registerForm, town: e.target.value })
                  }
                />
              </div>
              <div className="field">
                <label>Contact number</label>
                <input
                  type="tel"
                  placeholder="e.g. 082 000 0000"
                  value={registerForm.contact}
                  onChange={(e) =>
                    setRegisterForm({
                      ...registerForm,
                      contact: e.target.value,
                    })
                  }
                />
              </div>
              <div className="field">
                <label>Password</label>
                <input
                  type="password"
                  placeholder="Create a password"
                  value={registerForm.password}
                  onChange={(e) =>
                    setRegisterForm({
                      ...registerForm,
                      password: e.target.value,
                    })
                  }
                />
              </div>
              <div className="field">
                <label>I am registering as a</label>
                <select
                  value={registerForm.role}
                  onChange={(e) =>
                    setRegisterForm({
                      ...registerForm,
                      role: e.target.value,
                    })
                  }
                >
                  <option value="">Select your role</option>
                  {ROLES.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? "Creating account..." : "Create account"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default Login;
