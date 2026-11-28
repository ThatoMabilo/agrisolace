import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import "./Dashboard.css";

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

const SEVERITY_ORDER = { High: 0, Medium: 1, Clear: 2, Low: 3 };

const BADGE_INFO = {
  High: { label: "Urgent", className: "urgent" },
  Medium: { label: "Advisory", className: "advisory" },
  Clear: { label: "Opportunity", className: "positive" },
  Low: { label: "Normal", className: "" },
};

function formatDayLabel(dateStr, isToday) {
  if (isToday) return "Today";
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-ZA", { weekday: "short" });
}

function formatFullDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-ZA", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

function Dashboard() {
  const navigate = useNavigate();
  const username = localStorage.getItem("dss_username") || "Farmer";
  const province = localStorage.getItem("dss_province") || "South Africa";
  const town = localStorage.getItem("dss_town") || "";

  const [showRegionSearch, setShowRegionSearch] = useState(false);
  const [searchProvince, setSearchProvince] = useState("");
  const [searchTown, setSearchTown] = useState("");

  const [weather, setWeather] = useState([]);
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [weatherResponse, historyResponse] = await Promise.all([
          api.get("/weather/current"),
          api.get("/predictions/history"),
        ]);

        const todayStr = new Date().toLocaleDateString("en-CA");

        const sortedWeather = [...weatherResponse.data.weather]
          .filter((w) => w.forecastDate >= todayStr)
          .sort((a, b) => a.forecastDate.localeCompare(b.forecastDate));

        const sortedPredictions = [...historyResponse.data]
          .filter((p) => p.forecastDate >= todayStr)
          .sort((a, b) => a.forecastDate.localeCompare(b.forecastDate));

        setWeather(sortedWeather);
        setPredictions(sortedPredictions);
      } catch (err) {
        setError("Could not load your forecast. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("dss_token");
    localStorage.removeItem("dss_logged_in");
    localStorage.removeItem("dss_username");
    localStorage.removeItem("dss_province");
    localStorage.removeItem("dss_town");
    navigate("/");
  };

  const handleRegionSearch = (e) => {
    e.preventDefault();
    if (!searchProvince || !searchTown) return;
    navigate(
      `/forecast/region?province=${encodeURIComponent(
        searchProvince
      )}&town=${encodeURIComponent(searchTown)}`
    );
  };

  if (loading) {
    return (
      <div className="dashboard">
        <div className="dash-content">
          <p>Loading your forecast...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard">
        <div className="dash-content">
          <p>{error}</p>
        </div>
      </div>
    );
  }

  const today = weather[0];
  const upcomingDays = weather.slice(0, 8);

  const todaysPrediction = predictions.find(
    (p) => p.forecastDate === today?.forecastDate
  );

  const topPredictions = [...predictions]
    .sort(
      (a, b) =>
        SEVERITY_ORDER[a.alertLevel] - SEVERITY_ORDER[b.alertLevel] ||
        a.forecastDate.localeCompare(b.forecastDate)
    )
    .slice(0, 3);

  return (
    <div className="dashboard">
      <div className="dash-header">
        <nav className="dash-nav">
          <span className="dash-logo">AgriSolace</span>
          <div className="dash-nav-center">
            <span className="dash-location">
              {town}
              {town && province ? ", " : ""}
              {province}
            </span>
            <button
              className="region-search-toggle"
              onClick={() => setShowRegionSearch(!showRegionSearch)}
            >
              {showRegionSearch ? "Close" : "Check another region"}
            </button>
          </div>
          <div className="dash-nav-right">
            <span className="dash-username">{username}</span>
            <button className="dash-logout" onClick={handleLogout}>
              Sign out
            </button>
          </div>
        </nav>

        {showRegionSearch && (
          <form className="region-search-form" onSubmit={handleRegionSearch}>
            <select
              value={searchProvince}
              onChange={(e) => setSearchProvince(e.target.value)}
            >
              <option value="">Select province</option>
              {PROVINCES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Town / City"
              value={searchTown}
              onChange={(e) => setSearchTown(e.target.value)}
            />
            <button type="submit" className="btn-primary">
              Search
            </button>
          </form>
        )}

        <div className="dash-hero">
          <div className="dash-hero-left">
            <p className="dash-greeting">
              {greeting}, {username}
            </p>
            <h1 className="dash-title">Here is your farm forecast</h1>
            <p className="dash-subtitle">
              {town}
              {town && province ? ", " : ""}
              {province} - {today ? formatFullDate(today.forecastDate) : ""}
            </p>
          </div>
          <div className="dash-hero-right">
            <div className="dash-temp">
              {today ? `${Math.round(today.maxTemperature)}°` : "-"}
            </div>
            <div className="dash-condition">
              {today ? today.weatherCondition : ""}
            </div>
          </div>
        </div>
      </div>

      <div className="dash-content">
        <div className="summary-grid">
          <div className="summary-card">
            <div className="summary-val">
              {today ? `${today.rainfall}mm` : "-"}
            </div>
            <div className="summary-lbl">Rainfall</div>
          </div>
          <div className="summary-card">
            <div className="summary-val">
              {today ? `${Math.round(today.windSpeed)}km/h` : "-"}
            </div>
            <div className="summary-lbl">Wind speed</div>
          </div>
          <div className="summary-card">
            <div className="summary-val">
              {today ? `${Math.round(today.humidity)}%` : "-"}
            </div>
            <div className="summary-lbl">Humidity</div>
          </div>
          <div className="summary-card">
            <div
              className={`summary-val ${
                todaysPrediction
                  ? BADGE_INFO[todaysPrediction.alertLevel]?.className
                  : ""
              }`}
            >
              {todaysPrediction
                ? BADGE_INFO[todaysPrediction.alertLevel]?.label ||
                  todaysPrediction.alertLevel
                : "-"}
            </div>
            <div className="summary-lbl">Alert level</div>
          </div>
        </div>

        <div className="section-title">Your predictions</div>
        <div className="predictions">
          {topPredictions.length === 0 && (
            <p>No predictions available right now.</p>
          )}
          {topPredictions.map((prediction) => {
            const badge = BADGE_INFO[prediction.alertLevel] || {
              label: prediction.alertLevel,
              className: "",
            };
            return (
              <div className="pred-card" key={prediction.predictionId}>
                <div className="pred-header">
                  <div className="pred-info">
                    <div className="pred-title">
                      {formatFullDate(prediction.forecastDate)}
                    </div>
                    <div className="pred-date">
                      {prediction.townCity}, {prediction.province}
                    </div>
                  </div>
                  <span className={`badge ${badge.className}`}>
                    {badge.label}
                  </span>
                </div>
                <div className="pred-body">{prediction.predictionText}</div>
              </div>
            );
          })}
        </div>

        <div className="section-title">15 day forecast</div>
        <div className="forecast-strip">
          {upcomingDays.map((day, index) => (
            <div
              key={day.weatherId}
              className={`forecast-day ${index === 0 ? "today" : ""}`}
            >
              <div className="forecast-day-name">
                {formatDayLabel(day.forecastDate, index === 0)}
              </div>
              <div className="forecast-day-condition">
                {day.weatherCondition}
              </div>
              <div className="forecast-day-temp">
                {Math.round(day.maxTemperature)}°
              </div>
              <div className="forecast-day-rain">{day.rainfall}mm</div>
            </div>
          ))}
        </div>

        <div className="bottom-nav">
          <button
            className="nav-item active"
            onClick={() => navigate("/dashboard")}
          >
            <span>Dashboard</span>
          </button>
          <button className="nav-item" onClick={() => navigate("/forecast")}>
            <span>Forecast</span>
          </button>
          <button className="nav-item" onClick={() => navigate("/alerts")}>
            <span>Alerts</span>
          </button>
          <button className="nav-item" onClick={() => navigate("/profile")}>
            <span>Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
