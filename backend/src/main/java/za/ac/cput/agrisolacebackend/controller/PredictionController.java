package za.ac.cput.agrisolacebackend.controller;

import za.ac.cput.agrisolacebackend.domain.Farmer;
import za.ac.cput.agrisolacebackend.domain.PredictionResults;
import za.ac.cput.agrisolacebackend.dto.PredictionResultDTO;
import za.ac.cput.agrisolacebackend.repository.FarmerRepository;
import za.ac.cput.agrisolacebackend.repository.PredictionResultsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/predictions")
public class PredictionController {

    @Autowired
    private PredictionResultsRepository predictionResultsRepository;

    @Autowired
    private FarmerRepository farmerRepository;

    @GetMapping("/history")
    public ResponseEntity<?> getPredictionHistory(Authentication authentication) {
        String username = authentication.getName();

        Farmer farmer = farmerRepository.findByUsername(username)
                .orElseThrow(() -> new IllegalArgumentException("Farmer not found"));

        List<PredictionResults> predictions = predictionResultsRepository
                .findByFarmerOrderByForecastDateDesc(farmer);

        List<PredictionResultDTO> predictionDTOs = predictions.stream()
                .map(PredictionResultDTO::new)
                .toList();

        return ResponseEntity.ok(predictionDTOs);
    }
}