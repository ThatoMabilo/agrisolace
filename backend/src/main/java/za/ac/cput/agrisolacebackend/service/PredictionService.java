package za.ac.cput.agrisolacebackend.service;

import za.ac.cput.agrisolacebackend.domain.Farmer;
import za.ac.cput.agrisolacebackend.domain.PredictionResults;
import za.ac.cput.agrisolacebackend.domain.WeatherData;
import za.ac.cput.agrisolacebackend.repository.PredictionResultsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.*;

@Service
public class PredictionService {

    @Autowired
    private PredictionResultsRepository predictionResultsRepository;

    public List<PredictionResults> generatePredictions(Farmer farmer, List<WeatherData> weatherRecords) {
        List<PredictionResults> toSave = new ArrayList<>();
        Set<LocalDate> processedDates = new HashSet<>();

        for (WeatherData record : weatherRecords) {
            LocalDate forecastDate = record.getForecastDate();

            if (processedDates.contains(forecastDate)) {
                continue;
            }
            processedDates.add(forecastDate);

            PredictionResults evaluated = evaluateRecord(farmer, record);

            Optional<PredictionResults> existing = predictionResultsRepository
                    .findFirstByFarmerAndRegionAndForecastDate(farmer, record.getRegion(), forecastDate);

            if (existing.isEmpty()) {

                toSave.add(evaluated);
            } else {
                PredictionResults stored = existing.get();
                boolean changed = !stored.getPredictionText().equals(evaluated.getPredictionText())
                        || !stored.getAlertLevel().equals(evaluated.getAlertLevel());



                if (changed) {

                    stored.setPredictionText(evaluated.getPredictionText());
                    stored.setAlertLevel(evaluated.getAlertLevel());
                    stored.setDateGenerated(evaluated.getDateGenerated());
                    toSave.add(stored);
                }

            }
        }

        return predictionResultsRepository.saveAll(toSave);
    }

    private PredictionResults evaluateRecord(Farmer farmer, WeatherData record) {
        String text;
        String severity;

        if (record.getRainfall() > 30.0f) {
            text = String.format(Locale.ENGLISH, "Heavy rainfall of up to %.1fmm expected. Delay irrigation and protect vulnerable crops.", record.getRainfall());
            severity = "High";

        } else if (record.getWindSpeed() > 60.0f) {
            text = String.format(Locale.ENGLISH, "Winds of up to %.1fkm/h expected. Secure loose equipment and cover vulnerable vegetation.", record.getWindSpeed());
            severity = "High";

        } else if (record.getMaxTemperature() > 38.0f && record.getRainfall() < 5.0f) {
            text = String.format(Locale.ENGLISH, "Extreme heat of up to %.1f°C expected with no rainfall. Increase irrigation and provide shade for livestock.", record.getMaxTemperature());
            severity = "High";

        } else if (record.getMinTemperature() < 5.0f) {
            text = String.format(Locale.ENGLISH, "Overnight temperatures dropping to %.1f°C. Frost risk. Protect sensitive crops and ensure livestock have shelter.", record.getMinTemperature());
            severity = "High";

        } else if (record.getRainfall() >= 10.0f && record.getRainfall() <= 30.0f) {
            text = String.format(Locale.ENGLISH, "Moderate rainfall of %.1fmm expected. Monitor soil moisture before working the land.", record.getRainfall());
            severity = "Medium";


        } else if (record.getHumidity() > 80.0f) {
            severity = "Medium";

            String opening = String.format(Locale.ENGLISH,
                    "Humidity of around %.0f percent expected. ", record.getHumidity());
            String advice;

            if (record.getHumidity() > 90.0f) {
                advice = "Fungal disease risk is very high. Inspect crops daily and consider a preventive treatment.";
            } else if (record.getHumidity() > 85.0f) {
                advice = (record.getMaxTemperature() >= 20.0f)
                        ? "Warm, damp conditions favour fungal disease. Inspect crops regularly and improve airflow where you can."
                        : "Leaves will stay wet for longer. Delay spraying and check crops for mould or leaf spots.";
            } else {
                advice = "Monitor crops for signs of fungal disease.";
            }

            text = opening + advice;

        } else if (record.getMaxTemperature() >= 18.0f && record.getMaxTemperature() <= 24.0f
                && record.getRainfall() < 5.0f && record.getWindSpeed() < 20.0f) {
            text = "Favourable conditions expected. Consider this window for planting or spraying.";
            severity = "Clear";

        } else {
            text = "Conditions are suitable for normal farm operations.";
            severity = "Low";
        }

        PredictionResults prediction = new PredictionResults();
        prediction.setFarmer(farmer);
        prediction.setRegion(record.getRegion());
        prediction.setPredictionText(text);
        prediction.setAlertLevel(severity);
        prediction.setForecastDate(record.getForecastDate());
        prediction.setDateGenerated(LocalDateTime.now());

        return prediction;
    }
}