package za.ac.cput.agrisolacebackend.service;

import za.ac.cput.agrisolacebackend.domain.Region;
import za.ac.cput.agrisolacebackend.domain.WeatherData;
import za.ac.cput.agrisolacebackend.repository.WeatherDataRepository;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class WeatherService {

    @Autowired
    private WeatherDataRepository weatherDataRepository;

    @Value("${visualcrossing.api.key}")
    private String apiKey;

    public List<WeatherData> getWeatherForRegion(Region region) {

        Optional<WeatherData> mostRecent =
                weatherDataRepository.findTopByRegionOrderByTimestampDesc(region);

        boolean cacheIsFresh = mostRecent.isPresent()
                && mostRecent.get().getTimestamp().isAfter(LocalDateTime.now().minusHours(6));

        if (!cacheIsFresh) {
            List<WeatherData> freshData = fetchWeatherFromVisualCrossing(region);

            if (!freshData.isEmpty()) {
                weatherDataRepository.saveAll(freshData);
            }
        }


        return weatherDataRepository
                .findByRegionAndForecastDateGreaterThanEqualOrderByForecastDateAsc(
                        region, LocalDate.now());
    }

    public boolean isRecognisedLocation(String town, String province) {
        try {
            String location = town + "," + province + ",South Africa";
            String encodedLocation = java.net.URLEncoder.encode(location, "UTF-8");

            String url = "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/"
                    + encodedLocation
                    + "?unitGroup=metric&include=current&key=" + apiKey + "&contentType=json";

            HttpClient client = HttpClient.newHttpClient();
            HttpRequest request = HttpRequest.newBuilder().uri(URI.create(url)).GET().build();
            HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());

            if (response.statusCode() != 200) {
                return false;
            }

            JsonNode root = new ObjectMapper().readTree(response.body());
            String resolved = root.path("resolvedAddress").asText("").trim();
            System.out.println("[LOCATION] " + location + " resolved to: " + resolved);


            String firstPart = resolved.split(",")[0].trim().toLowerCase();

            boolean provinceLevel = firstPart.equals(province.trim().toLowerCase());
            boolean countryLevel = firstPart.equals("south africa");

            return !resolved.isEmpty() && !provinceLevel && !countryLevel;

        } catch (Exception e) {
            System.out.println("Error checking location: " + e.getMessage());
            return false;
        }
    }

    private List<WeatherData> fetchWeatherFromVisualCrossing(Region region) {
        List<WeatherData> records = new ArrayList<>();

        try {
            String location = region.getTownCity() + "," + region.getProvince() + ",South Africa";
            String encodedLocation = java.net.URLEncoder.encode(location, "UTF-8");

            String url = "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/"
                    + encodedLocation
                    + "?unitGroup=metric&include=days&key=" + apiKey + "&contentType=json";

            HttpClient client = HttpClient.newHttpClient();
            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create(url))
                    .GET()
                    .build();

            HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());

            if (response.statusCode() != 200) {
                System.out.println("Visual Crossing API call failed with status: " + response.statusCode());
                return records;
            }

            ObjectMapper mapper = new ObjectMapper();
            JsonNode root = mapper.readTree(response.body());
            JsonNode days = root.get("days");

            for (JsonNode day : days) {
                LocalDate forecastDate = LocalDate.parse(day.get("datetime").asText());


                WeatherData weatherData = weatherDataRepository
                        .findFirstByRegionAndForecastDate(region, forecastDate)
                        .orElseGet(WeatherData::new);

                weatherData.setRegion(region);
                weatherData.setForecastDate(forecastDate);
                weatherData.setTimestamp(LocalDateTime.now());
                weatherData.setMinTemperature((float) day.get("tempmin").asDouble());
                weatherData.setMaxTemperature((float) day.get("tempmax").asDouble());
                weatherData.setRainfall((float) day.get("precip").asDouble());
                weatherData.setWindSpeed((float) day.get("windspeed").asDouble());
                weatherData.setHumidity((float) day.get("humidity").asDouble());
                weatherData.setWeatherCondition(day.get("conditions").asText());
                weatherData.setDataType("forecast");

                records.add(weatherData);
            }

        } catch (Exception e) {
            System.out.println("Error fetching weather data: " + e.getMessage());
        }

        return records;
    }
}