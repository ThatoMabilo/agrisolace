package za.ac.cput.agrisolacebackend.controller;

import za.ac.cput.agrisolacebackend.domain.Farmer;
import za.ac.cput.agrisolacebackend.domain.PredictionResults;
import za.ac.cput.agrisolacebackend.domain.Region;
import za.ac.cput.agrisolacebackend.domain.WeatherData;
import za.ac.cput.agrisolacebackend.dto.PredictionResultDTO;
import za.ac.cput.agrisolacebackend.dto.WeatherDataDTO;
import za.ac.cput.agrisolacebackend.repository.FarmerRepository;
import za.ac.cput.agrisolacebackend.repository.RegionRepository;
import za.ac.cput.agrisolacebackend.service.PredictionService;
import za.ac.cput.agrisolacebackend.service.RegionValidator;
import za.ac.cput.agrisolacebackend.service.WeatherService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/weather")
public class WeatherController {

    @Autowired
    private WeatherService weatherService;

    @Autowired
    private PredictionService predictionService;

    @Autowired
    private FarmerRepository farmerRepository;

    @Autowired
    private RegionRepository regionRepository;

    @Autowired
    private RegionValidator regionValidator;

    @GetMapping("/current")
    public ResponseEntity<?> getMyWeather(Authentication authentication) {
        String username = authentication.getName();

        Farmer farmer = farmerRepository.findByUsername(username)
                .orElseThrow(() -> new IllegalArgumentException("Farmer not found"));

        List<WeatherData> weather = weatherService.getWeatherForRegion(farmer.getRegion());
        List<PredictionResults> predictions = predictionService.generatePredictions(farmer, weather);

        List<WeatherDataDTO> weatherDTOs = weather.stream()
                .map(WeatherDataDTO::new)
                .toList();

        List<PredictionResultDTO> predictionDTOs = predictions.stream()
                .map(PredictionResultDTO::new)
                .toList();

        return ResponseEntity.ok(Map.of(
                "weather", weatherDTOs,
                "predictions", predictionDTOs
        ));
    }

    @GetMapping("/region")
    public ResponseEntity<?> getWeatherForOtherRegion(
            @RequestParam String province,
            @RequestParam String town
    ) {
        if (!regionValidator.isValidProvince(province)) {
            return ResponseEntity.badRequest().body(Map.of("message", "That is not a recognised South African province"));
        }

        String cleanTown = town == null ? "" : town.trim();
        if (cleanTown.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Please enter a town or city"));
        }

        Optional<Region> existing = regionRepository.findByProvinceAndTownCity(province, cleanTown);
        boolean createdNow = existing.isEmpty();

        Region region;
        if (existing.isPresent()) {
            region = existing.get();
        } else {
            if (!weatherService.isRecognisedLocation(cleanTown, province)) {
                return ResponseEntity.status(404).body(Map.of(
                        "message", "We could not find that town in " + province + ". Please check the spelling."));
            }
            Region newRegion = new Region();
            newRegion.setProvince(province);
            newRegion.setTownCity(cleanTown);
            region = regionRepository.save(newRegion);
        }

        List<WeatherData> weather = weatherService.getWeatherForRegion(region);


        if (weather.isEmpty() && createdNow) {
            regionRepository.delete(region);
            return ResponseEntity.status(404).body(Map.of(
                    "message", "We could not find weather data for that town. Please check the spelling."));
        }

        List<WeatherDataDTO> weatherDTOs = weather.stream()
                .map(WeatherDataDTO::new)
                .toList();

        return ResponseEntity.ok(weatherDTOs);
    }
}