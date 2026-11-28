package za.ac.cput.agrisolacebackend.repository;

import za.ac.cput.agrisolacebackend.domain.Region;
import za.ac.cput.agrisolacebackend.domain.WeatherData;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface WeatherDataRepository extends JpaRepository<WeatherData, Long> {
    java.util.Optional<WeatherData> findTopByRegionOrderByTimestampDesc(Region region);
    boolean existsByRegionAndForecastDate(Region region, java.time.LocalDate forecastDate);
    Optional<WeatherData> findFirstByRegionAndForecastDate(Region region, LocalDate forecastDate);

    List<WeatherData> findByRegionAndForecastDateGreaterThanEqualOrderByForecastDateAsc(
            Region region, LocalDate forecastDate);
}