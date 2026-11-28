package za.ac.cput.agrisolacebackend.repository;

import za.ac.cput.agrisolacebackend.domain.Farmer;
import za.ac.cput.agrisolacebackend.domain.PredictionResults;
import org.springframework.data.jpa.repository.JpaRepository;
import za.ac.cput.agrisolacebackend.domain.Region;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface PredictionResultsRepository extends JpaRepository<PredictionResults, Long> {
    boolean existsByFarmerAndRegionAndForecastDate(Farmer farmer, Region region, java.time.LocalDate forecastDate);
    List<PredictionResults> findByFarmerOrderByForecastDateDesc(Farmer farmer);
    Optional<PredictionResults> findFirstByFarmerAndRegionAndForecastDate(
            Farmer farmer, Region region, LocalDate forecastDate);
}