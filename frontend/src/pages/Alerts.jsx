import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import "./Alerts.css";

const BADGE_INFO = {
  High: { label: "Urgent", className: "urgent" },
  Medium: { label: "Advisory", className: "advisory" },
  Clear: { label: "Opportunity", className: "positive" },
  Low: { label: "Normal", className: "" },
};

function getDateGroupLabel(forecastDate) {
  const today = new Date();
  const target = new Date(forecastDate);

  today.setHours(0, 0, 0, 0);
  target.setHours(0, 0, 0, 0);

  const diffDays = Math.round((today - target) / (1000 * 60 * 60 * 24));

  const formatted = target.toLocaleDateString("en-ZA", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  if (diffDays === 0) return `Today - ${formatted}`;
  if (diffDays === 1) return `Yesterday - ${formatted}`;
  if (diffDays === -1) return `Tomorrow - ${formatted}`;
  return formatted;
}

function formatGeneratedTime(dateGeneratedStr) {
  const date = new Date(dateGeneratedStr);
  return `Generated at ${date.toLocaleTimeString("en-ZA", {
    hour: "2-digit",
    minute: "2-digit",
  })}`;
}

function groupByDate(predictions) {
  const groups = {};

  predictions.forEach((prediction) => {
    const label = getDateGroupLabel(prediction.forecastDate);
    if (!groups[label]) {
      groups[label] = [];
    }
    groups[label].push(prediction);
  });

  return Object.entries(groups).map(([date, items]) => ({ date, items }));
}

function Alerts() {
  const navigate = useNavigate();
  const username = localStorage.getItem("dss_username") || "Farmer";
  const province = localStorage.getItem("dss_province") || "South Africa";
  const town = localStorage.getItem("dss_town") || "";

  const [alertGroups, setAlertGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const response = await api.get("/predictions/history");
        const grouped = groupByDate(response.data);
        setAlertGroups(grouped);
      } catch (err) {
        setError("Could not load your alerts. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchAlerts();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("dss_token");
    localStorage.removeItem("dss_logged_in");
    localStorage.removeItem("dss_username");
    localStorage.removeItem("dss_province");
    localStorage.removeItem("dss_town");
    navigate("/");
  };

  if (loading) {
    return (
      <div className="alerts-page">
        <div className="alerts-content">
          <p>Loading your alerts...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alerts-page">
        <div className="alerts-content">
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="alerts-page">
      <div className="alerts-header">
        <nav className="dash-nav">
          <span className="dash-logo">AgriSolace</span>
          <div className="dash-nav-center">
            <span className="dash-location">
              {town}
              {town && province ? ", " : ""}
              {province}
            </span>
          </div>
          <div className="dash-nav-right">
            <span className="dash-username">{username}</span>
            <button className="dash-logout" onClick={handleLogout}>
              Sign out
            </button>
          </div>
        </nav>
        <div className="alerts-hero">
          <h1>Your alerts</h1>
          <p>A record of all predictions generated for your farm</p>
        </div>
      </div>

      <div className="alerts-content">
        {alertGroups.length === 0 && <p>No alerts generated yet.</p>}
        {alertGroups.map((group, groupIndex) => (
          <div key={groupIndex} className="alert-group">
            <div className="date-divider">{group.date}</div>
            <div className="alert-grid">
              {group.items.map((prediction) => {
                const badge = BADGE_INFO[prediction.alertLevel] || {
                  label: prediction.alertLevel,
                  className: "",
                };
                return (
                  <div key={prediction.predictionId} className="alert-card">
                    <div className="alert-header">
                      <div className="alert-info">
                        <div className="alert-title">
                          {new Date(prediction.forecastDate).toLocaleDateString(
                            "en-ZA",
                            {
                              weekday: "long",
                              day: "numeric",
                              month: "long",
                            }
                          )}
                        </div>
                        <div className="alert-generated">
                          {formatGeneratedTime(prediction.dateGenerated)}
                        </div>
                      </div>
                      <span className={`badge ${badge.className}`}>
                        {badge.label}
                      </span>
                    </div>
                    <div className="alert-body">
                      {prediction.predictionText}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        <div className="bottom-nav">
          <button className="nav-item" onClick={() => navigate("/dashboard")}>
            Dashboard
          </button>
          <button className="nav-item" onClick={() => navigate("/forecast")}>
            Forecast
          </button>
          <button
            className="nav-item active"
            onClick={() => navigate("/alerts")}
          >
            Alerts
          </button>
          <button className="nav-item" onClick={() => navigate("/profile")}>
            Profile
          </button>
        </div>
      </div>
    </div>
  );
}

export default Alerts;
