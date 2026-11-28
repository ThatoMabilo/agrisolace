import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import "./Forecast.css";

const BADGE_INFO = {
  High: { label: "Urgent", className: "badge-storm" },
  Medium: { label: "Advisory", className: "badge-rain" },
  Clear: { label: "Opportunity", className: "badge-clear" },
  Low: { label: "Normal", className: "badge-cloudy" },
};

function formatDayLabel(dateStr, isToday) {
  if (isToday) return "Today";
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-ZA", { weekday: "long" });
}

function formatFullDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-ZA", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function Forecast() {
  const navigate = useNavigate();
  const username = localStorage.getItem("dss_username") || "Farmer";
  const province = localStorage.getItem("dss_province") || "South Africa";
  const town = localStorage.getItem("dss_town") || "";

  const [weather, setWeather] = useState([]);
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchForecast = async () => {
      try {
        const [weatherResponse, historyResponse] = await Promise.all([
          api.get("/weather/current"),
          api.get("/predictions/history"),
        ]);

        const todayStr = new Date().toLocaleDateString("en-CA");

        const sortedWeather = [...weatherResponse.data.weather]
          .filter((w) => w.forecastDate >= todayStr)
          .sort((a, b) => a.forecastDate.localeCompare(b.forecastDate));

        setWeather(sortedWeather);
        setPredictions(historyResponse.data);
      } catch (err) {
        setError("Could not load your forecast. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchForecast();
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
      <div className="forecast-page">
        <div className="forecast-content">
          <p>Loading your forecast...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="forecast-page">
        <div className="forecast-content">
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="forecast-page">
      <div className="forecast-header">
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
        <div className="forecast-hero">
          <h1>15 day forecast</h1>
          <p>
            Detailed predictions for {town}
            {town && province ? ", " : ""}
            {province}
          </p>
        </div>
      </div>

      <div className="forecast-content">
        {weather.map((day, index) => {
          const matchedPrediction = predictions.find(
            (p) => p.forecastDate === day.forecastDate
          );
          const badge = matchedPrediction
            ? BADGE_INFO[matchedPrediction.alertLevel] || {
                label: matchedPrediction.alertLevel,
                className: "badge-cloudy",
              }
            : { label: day.weatherCondition, className: "badge-cloudy" };

          return (
            <div
              key={day.weatherId}
              className={`forecast-card ${index === 0 ? "today" : ""}`}
            >
              <div className="forecast-card-header">
                <div>
                  <div className="forecast-card-day">
                    {formatDayLabel(day.forecastDate, index === 0)}
                  </div>
                  <div className="forecast-card-date">
                    {formatFullDate(day.forecastDate)}
                  </div>
                </div>
                <span className={`forecast-badge ${badge.className}`}>
                  {badge.label}
                </span>
              </div>
              <div className="forecast-card-stats">
                <div className="forecast-stat">
                  <div className="forecast-stat-val">
                    {Math.round(day.maxTemperature)}°C
                  </div>
                  <div className="forecast-stat-lbl">Max temp</div>
                </div>
                <div className="forecast-stat">
                  <div className="forecast-stat-val">
                    {Math.round(day.minTemperature)}°C
                  </div>
                  <div className="forecast-stat-lbl">Min temp</div>
                </div>
                <div className="forecast-stat">
                  <div className="forecast-stat-val">{day.rainfall}mm</div>
                  <div className="forecast-stat-lbl">Rainfall</div>
                </div>
                <div className="forecast-stat">
                  <div className="forecast-stat-val">
                    {Math.round(day.windSpeed)}km/h
                  </div>
                  <div className="forecast-stat-lbl">Wind</div>
                </div>
              </div>
              <div className="forecast-card-summary">
                {matchedPrediction
                  ? matchedPrediction.predictionText
                  : "No recommendation available for this day."}
              </div>
            </div>
          );
        })}

        <div className="bottom-nav">
          <button className="nav-item" onClick={() => navigate("/dashboard")}>
            Dashboard
          </button>
          <button
            className="nav-item active"
            onClick={() => navigate("/forecast")}
          >
            Forecast
          </button>
          <button className="nav-item" onClick={() => navigate("/alerts")}>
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

export default Forecast;
