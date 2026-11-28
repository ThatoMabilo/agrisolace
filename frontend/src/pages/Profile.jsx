import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import "./Profile.css";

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

function Profile() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [editingField, setEditingField] = useState(null);
  const [fieldValue, setFieldValue] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get("/farmer/profile");
        setProfile(response.data);
      } catch (err) {
        setError("Could not load your profile. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("dss_token");
    localStorage.removeItem("dss_logged_in");
    localStorage.removeItem("dss_username");
    localStorage.removeItem("dss_province");
    localStorage.removeItem("dss_town");
    navigate("/");
  };

  const startEditing = (field, currentValue) => {
    setEditingField(field);
    setFieldValue(field === "password" ? "" : currentValue);
  };

  const cancelEditing = () => {
    setEditingField(null);
    setFieldValue("");
  };

  const saveField = async () => {
    setSaving(true);
    try {
      const payload = {};

      if (editingField === "townCity") {
        payload.province = profile.province;
        payload.town = fieldValue;
      } else if (editingField === "province") {
        payload.province = fieldValue;
        payload.town = profile.townCity;
      } else if (editingField === "contact") {
        payload.contact = fieldValue;
      } else if (editingField === "password") {
        payload.password = fieldValue;
      }

      const response = await api.put("/farmer/profile", payload);
      setProfile(response.data);

      if (editingField === "province" || editingField === "townCity") {
        localStorage.setItem("dss_province", response.data.province);
        localStorage.setItem("dss_town", response.data.townCity);
      }

      setEditingField(null);
      setFieldValue("");
    } catch (err) {
      setError("Could not save your changes. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="profile-page">
        <div className="profile-content">
          <p>Loading your profile...</p>
        </div>
      </div>
    );
  }

  if (error && !profile) {
    return (
      <div className="profile-page">
        <div className="profile-content">
          <p>{error}</p>
        </div>
      </div>
    );
  }

  const initials = profile.username.substring(0, 2).toUpperCase();

  return (
    <div className="profile-page">
      <div className="profile-header">
        <nav className="dash-nav">
          <span className="dash-logo">AgriSolace</span>
          <div className="dash-nav-center">
            <span className="dash-location">
              {profile.townCity}, {profile.province}
            </span>
          </div>
          <div className="dash-nav-right">
            <span className="dash-username">{profile.username}</span>
            <button className="dash-logout" onClick={handleLogout}>
              Sign out
            </button>
          </div>
        </nav>
        <div className="profile-hero">
          <div className="profile-avatar">{initials}</div>
          <h1>{profile.username}</h1>
          <p>
            {profile.townCity}, {profile.province}
          </p>
        </div>
      </div>

      <div className="profile-content">
        {error && <p className="error">{error}</p>}

        <div className="section-title">Account details</div>
        <div className="details-card">
          <div className="detail-row">
            <span className="detail-label">Username</span>
            <div className="detail-right">
              <span className="detail-value">{profile.username}</span>
            </div>
          </div>

          <div className="detail-row">
            <span className="detail-label">Province</span>
            <div className="detail-right">
              {editingField === "province" ? (
                <>
                  <select
                    value={fieldValue}
                    onChange={(e) => setFieldValue(e.target.value)}
                  >
                    {PROVINCES.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                  <button onClick={saveField} disabled={saving}>
                    Save
                  </button>
                  <button onClick={cancelEditing}>Cancel</button>
                </>
              ) : (
                <>
                  <span className="detail-value">{profile.province}</span>
                  <button
                    className="detail-edit"
                    aria-label="Edit province"
                    onClick={() => startEditing("province", profile.province)}
                  >
                    ✎
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="detail-row">
            <span className="detail-label">Town / City</span>
            <div className="detail-right">
              {editingField === "townCity" ? (
                <>
                  <input
                    type="text"
                    value={fieldValue}
                    onChange={(e) => setFieldValue(e.target.value)}
                  />
                  <button onClick={saveField} disabled={saving}>
                    Save
                  </button>
                  <button onClick={cancelEditing}>Cancel</button>
                </>
              ) : (
                <>
                  <span className="detail-value">{profile.townCity}</span>
                  <button
                    className="detail-edit"
                    aria-label="Edit town"
                    onClick={() => startEditing("townCity", profile.townCity)}
                  >
                    ✎
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="detail-row">
            <span className="detail-label">Contact number</span>
            <div className="detail-right">
              {editingField === "contact" ? (
                <>
                  <input
                    type="tel"
                    value={fieldValue}
                    onChange={(e) => setFieldValue(e.target.value)}
                  />
                  <button onClick={saveField} disabled={saving}>
                    Save
                  </button>
                  <button onClick={cancelEditing}>Cancel</button>
                </>
              ) : (
                <>
                  <span className="detail-value">{profile.contact}</span>
                  <button
                    className="detail-edit"
                    aria-label="Edit contact number"
                    onClick={() => startEditing("contact", profile.contact)}
                  >
                    ✎
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="detail-row">
            <span className="detail-label">Password</span>
            <div className="detail-right">
              {editingField === "password" ? (
                <>
                  <input
                    type="password"
                    placeholder="New password"
                    value={fieldValue}
                    onChange={(e) => setFieldValue(e.target.value)}
                  />
                  <button onClick={saveField} disabled={saving}>
                    Save
                  </button>
                  <button onClick={cancelEditing}>Cancel</button>
                </>
              ) : (
                <>
                  <span className="detail-value">••••••••</span>
                  <button
                    className="detail-edit"
                    aria-label="Change password"
                    onClick={() => startEditing("password", "")}
                  >
                    ✎
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="signout-wrap">
          <button className="signout-btn" onClick={handleLogout}>
            Sign out
          </button>
        </div>

        <div className="bottom-nav">
          <button className="nav-item" onClick={() => navigate("/dashboard")}>
            Dashboard
          </button>
          <button className="nav-item" onClick={() => navigate("/forecast")}>
            Forecast
          </button>
          <button className="nav-item" onClick={() => navigate("/alerts")}>
            Alerts
          </button>
          <button
            className="nav-item active"
            onClick={() => navigate("/profile")}
          >
            Profile
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;
