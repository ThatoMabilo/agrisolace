import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import api from "../api/axios";
import "./Forecast.css";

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

function RegionForecast() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const province = searchParams.get("province") || "Unknown province";
  const town = searchParams.get("town") || "Unknown town";

  const username = localStorage.getItem("dss_username") || "Farmer";

  const [weather, setWeather] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRegionWeather = async () => {
      try {
        const response = await api.get("/weather/region", {
          params: { province, town },
        });
        const sortedWeather = [...response.data].sort(
          (a, b) => new Date(a.forecastDate) - new Date(b.forecastDate)
        );
        setWeather(sortedWeather);
      } catch (err) {
        const status = err.response?.status;
        const message =
          status === 404
            ? "Oopsie, that region either does not exist or is misspelled. Please try again."
            : err.response?.data?.message ||
              "Could not load weather for that region. Please try again.";
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    fetchRegionWeather();
  }, [province, town]);

  if (loading) {
    return (
      <div className="forecast-page">
        <div className="forecast-content">
          <p>
            Loading weather for {town}, {province}...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="region-error-page">
        <div className="region-error-card">
          <p className="region-error-message">{error}</p>
          <button
            className="region-error-btn"
            onClick={() => navigate("/dashboard")}
          >
            Back to Dashboard
          </button>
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
              {town}, {province}
            </span>
          </div>
          <div className="dash-nav-right">
            <span className="dash-username">{username}</span>
            <button
              className="back-to-dashboard-btn"
              onClick={() => navigate("/dashboard")}
            >
              Dashboard
            </button>
          </div>
        </nav>
        <div className="forecast-hero">
          <h1>
            Weather for {town}, {province}
          </h1>
          <p>Forecast for a region other than your own</p>
        </div>
      </div>

      <div className="forecast-content">
        {weather.length === 0 && (
          <p>No weather data available for this region.</p>
        )}
        {weather.map((day, index) => (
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
              <span className="forecast-badge badge-cloudy">
                {day.weatherCondition}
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
          </div>
        ))}
      </div>
    </div>
  );
}

export default RegionForecast;
