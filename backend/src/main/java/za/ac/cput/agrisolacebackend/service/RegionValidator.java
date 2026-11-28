package za.ac.cput.agrisolacebackend.service;

import org.springframework.stereotype.Component;

import java.util.Set;

@Component
public class RegionValidator {

    private static final Set<String> VALID_PROVINCES = Set.of(
            "Eastern Cape", "Free State", "Gauteng", "KwaZulu-Natal",
            "Limpopo", "Mpumalanga", "Northern Cape", "North West", "Western Cape"
    );

    public boolean isValidProvince(String province) {
        return VALID_PROVINCES.contains(province);
    }
}