package za.ac.cput.agrisolacebackend.dto;

import za.ac.cput.agrisolacebackend.domain.PredictionResults;

import java.time.LocalDate;
import java.time.LocalDateTime;

public class PredictionResultDTO {

    private Long predictionId;
    private String predictionText;
    private String alertLevel;
    private LocalDate forecastDate;
    private LocalDateTime dateGenerated;
    private String province;
    private String townCity;

    public PredictionResultDTO(PredictionResults prediction) {
        this.predictionId = prediction.getPredictionId();
        this.predictionText = prediction.getPredictionText();
        this.alertLevel = prediction.getAlertLevel();
        this.forecastDate = prediction.getForecastDate();
        this.dateGenerated = prediction.getDateGenerated();
        this.province = prediction.getRegion().getProvince();
        this.townCity = prediction.getRegion().getTownCity();
    }

    public Long getPredictionId() { return predictionId; }
    public String getPredictionText() { return predictionText; }
    public String getAlertLevel() { return alertLevel; }
    public LocalDate getForecastDate() { return forecastDate; }
    public LocalDateTime getDateGenerated() { return dateGenerated; }
    public String getProvince() { return province; }
    public String getTownCity() { return townCity; }
}