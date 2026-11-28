package za.ac.cput.agrisolacebackend.controller;

import za.ac.cput.agrisolacebackend.domain.Farmer;
import za.ac.cput.agrisolacebackend.domain.Region;
import za.ac.cput.agrisolacebackend.dto.FarmerDTO;
import za.ac.cput.agrisolacebackend.repository.FarmerRepository;
import za.ac.cput.agrisolacebackend.repository.RegionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/farmer")
public class ProfileController {

    @Autowired
    private FarmerRepository farmerRepository;

    @Autowired
    private RegionRepository regionRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @GetMapping("/profile")
    public ResponseEntity<?> getProfile(Authentication authentication) {
        String username = authentication.getName();

        Farmer farmer = farmerRepository.findByUsername(username)
                .orElseThrow(() -> new IllegalArgumentException("Farmer not found"));

        return ResponseEntity.ok(new FarmerDTO(farmer));
    }

    @PutMapping("/profile")
    public ResponseEntity<?> updateProfile(
            Authentication authentication,
            @RequestBody Map<String, String> request
    ) {
        String username = authentication.getName();

        Farmer farmer = farmerRepository.findByUsername(username)
                .orElseThrow(() -> new IllegalArgumentException("Farmer not found"));

        String contact = request.get("contact");
        String province = request.get("province");
        String town = request.get("town");
        String password = request.get("password");

        if (contact != null && !contact.isEmpty()) {
            farmer.setContact(contact);
        }

        if (password != null && !password.isEmpty()) {
            farmer.setPassword(passwordEncoder.encode(password));
        }

        if (province != null && !province.isEmpty() && town != null && !town.isEmpty()) {
            Region region = regionRepository.findByProvinceAndTownCity(province, town)
                    .orElseGet(() -> {
                        Region newRegion = new Region();
                        newRegion.setProvince(province);
                        newRegion.setTownCity(town);
                        return regionRepository.save(newRegion);
                    });
            farmer.setRegion(region);
        }

        Farmer updated = farmerRepository.save(farmer);

        return ResponseEntity.ok(new FarmerDTO(updated));
    }
}