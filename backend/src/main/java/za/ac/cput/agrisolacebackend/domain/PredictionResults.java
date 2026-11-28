package za.ac.cput.agrisolacebackend.domain;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "prediction_results")
@Getter
@Setter
public class PredictionResults {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long predictionId;

    @ManyToOne
    @JoinColumn(name = "farmer_id", referencedColumnName = "farmerId")
    private Farmer farmer;

    @ManyToOne
    @JoinColumn(name = "region_id", referencedColumnName = "regionId")
    private Region region;

    @Column(name = "prediction_text", nullable = false, columnDefinition = "TEXT")
    private String predictionText;

    @Column(name = "alert_level", nullable = false)
    private String alertLevel;

    @Column(name = "date_generated", nullable = false)
    private LocalDateTime dateGenerated;

    @Column(name = "forecast_date")
    private java.time.LocalDate forecastDate;
}