package za.ac.cput.agrisolacebackend.dto;

import za.ac.cput.agrisolacebackend.domain.WeatherData;

import java.time.LocalDate;
import java.time.LocalDateTime;

public class WeatherDataDTO {

    private Long weatherId;
    private LocalDate forecastDate;
    private LocalDateTime timestamp;
    private Float minTemperature;
    private Float maxTemperature;
    private Float rainfall;
    private Float windSpeed;
    private Float humidity;
    private String weatherCondition;
    private String dataType;
    private String province;
    private String townCity;

    public WeatherDataDTO(WeatherData weather) {
        this.weatherId = weather.getWeatherId();
        this.forecastDate = weather.getForecastDate();
        this.timestamp = weather.getTimestamp();
        this.minTemperature = weather.getMinTemperature();
        this.maxTemperature = weather.getMaxTemperature();
        this.rainfall = weather.getRainfall();
        this.windSpeed = weather.getWindSpeed();
        this.humidity = weather.getHumidity();
        this.weatherCondition = weather.getWeatherCondition();
        this.dataType = weather.getDataType();
        this.province = weather.getRegion().getProvince();
        this.townCity = weather.getRegion().getTownCity();
    }

    public Long getWeatherId() { return weatherId; }
    public LocalDate getForecastDate() { return forecastDate; }
    public LocalDateTime getTimestamp() { return timestamp; }
    public Float getMinTemperature() { return minTemperature; }
    public Float getMaxTemperature() { return maxTemperature; }
    public Float getRainfall() { return rainfall; }
    public Float getWindSpeed() { return windSpeed; }
    public Float getHumidity() { return humidity; }
    public String getWeatherCondition() { return weatherCondition; }
    public String getDataType() { return dataType; }
    public String getProvince() { return province; }
    public String getTownCity() { return townCity; }
}