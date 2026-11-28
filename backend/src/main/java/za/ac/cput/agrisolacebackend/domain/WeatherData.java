package za.ac.cput.agrisolacebackend.domain;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "weather_data")
@Getter
@Setter
public class WeatherData {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long weatherId;

    @ManyToOne
    @JoinColumn(name = "region_id", referencedColumnName = "regionId")
    private Region region;

    @Column(name = "forecast_date", nullable = false)
    private LocalDate forecastDate;

    @Column(nullable = false)
    private LocalDateTime timestamp;

    @Column(name = "min_temperature", nullable = false)
    private Float minTemperature;

    @Column(name = "max_temperature", nullable = false)
    private Float maxTemperature;

    @Column(nullable = false)
    private Float rainfall;

    @Column(name = "wind_speed", nullable = false)
    private Float windSpeed;

    @Column(nullable = false)
    private Float humidity;

    @Column(name = "weather_condition", nullable = false)
    private String weatherCondition;

    @Column(name = "data_type", nullable = false)
    private String dataType;
}