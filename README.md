# AgriSolace Decision Support System

AgriSolace is a web based decision support system for commercial farmers in South Africa. A farmer registers with the town and province where they farm, and the system turns the weather forecast for that area into plain recommendations such as "Delay spraying" or "Good conditions for planting", instead of leaving the farmer to interpret raw figures and complex charts.

# Student: Thato Mabilo 222148349 
# Supervisor: Prof Tiko Iyamu

## How it works

1. The farmer registers and logs in. Passwords are hashed with BCrypt and the backend issues a JWT that the frontend sends with every request.
2. The backend fetches a daily forecast for the farmer's region from the Visual Crossing Weather API. So, if the stored forecast is less than six hours old, it'll be reused so that the API is not called on every page load.
3. A rule engine (rules R1 to R8 in `PredictionService`) checks each forecast day against thresholds for rain, wind, heat, frost and humidity. For example, rain above 30 mm gives an urgent warning, and temperatures above 38 degrees with almost no rain give a heat stress warning.
4. Each result is saved with an alert level (High, Medium, Clear or Low), shown on the dashboard as Urgent, Advisory, Opportunity or Normal.

Disclaimer: The forecast data actually comes from the external API, the system itself doesn't predict any weather data. It is a rule-based, prescriptive system that decides what the predicted forecast data means for the farmer and how the farmer should act on it.

## Structure

```
backend/    Spring Boot API (controller, service, repository layers)
frontend/   React app (Vite)
```

Database tables: Farmer, Region, WeatherData and PredictionResults.

## Running it

You need Java 21, Node.js 18 or later, MySQL 8 and a Visual Crossing API key. A free key takes just a few minutes to get at visualcrossing.com.

**1. Create the database**

```sql
CREATE DATABASE agrisolace_db;
```

The tables are created automatically the first time the backend starts.

**2. Configure the backend**

The real `application.properties` is not in this repository because it holds passwords and keys. So instead:

1. Go to `backend/src/main/resources`.
2. Copy `application.properties.example` and name the copy `application.properties`.
3. Fill in your MySQL username and password, your Visual Crossing key (from their website), and a long random text for `jwt.secret`.

**3. Start the backend** (from the `backend` folder)

```
./mvnw spring-boot:run
```

It runs on http://localhost:8080.

**4. Start the frontend** (from the `frontend` folder, in a second terminal)

```
npm install
npm run dev
```

It runs on http://localhost:5173.

**5. Run it :)**

Open http://localhost:5173, register as a farmer (for example, a town such as Nelspruit in Mpumalanga), and log in. The dashboard shows the next few days of forecast with the recommendations for that area.

## Limitations

- The rules use fixed thresholds that I set from general agricultural guidance and literature, they were not checked by any meteorologists.
