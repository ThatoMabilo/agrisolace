package za.ac.cput.agrisolacebackend.service;

import za.ac.cput.agrisolacebackend.domain.Farmer;
import za.ac.cput.agrisolacebackend.domain.Region;
import za.ac.cput.agrisolacebackend.domain.Role;
import za.ac.cput.agrisolacebackend.repository.FarmerRepository;
import za.ac.cput.agrisolacebackend.repository.RegionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private FarmerRepository farmerRepository;

    @Autowired
    private RegionRepository regionRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private RegionValidator regionValidator;

    public Farmer register(String name, String surname, String username, String password, String contact, String province, String townCity, String role) {

        if (name == null || name.isEmpty() ||
                surname == null || surname.isEmpty() ||
                username == null || username.isEmpty() ||
                password == null || password.isEmpty() ||
                contact == null || contact.isEmpty() ||
                province == null || province.isEmpty() ||
                townCity == null || townCity.isEmpty() ||
                role == null || role.isEmpty()) {
            throw new IllegalArgumentException("All fields are required");
        }

        if (!regionValidator.isValidProvince(province)) {
            throw new IllegalArgumentException("That is not a recognised South African province");
        }

        if (farmerRepository.findByUsername(username).isPresent()) {
            throw new IllegalArgumentException("That username is already taken");
        }

        if (farmerRepository.findBySurnameAndContact(surname, contact).isPresent()) {
            throw new IllegalArgumentException("A farmer with this surname and contact number is already registered");
        }

        Role parsedRole;
        try {
            parsedRole = Role.valueOf(role.toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new IllegalArgumentException("Role must be either Farmer or Supplier");
        }

        Region region = regionRepository.findByProvinceAndTownCity(province, townCity)
                .orElseGet(() -> {
                    Region newRegion = new Region();
                    newRegion.setProvince(province);
                    newRegion.setTownCity(townCity);
                    return regionRepository.save(newRegion);
                });

        Farmer farmer = new Farmer();
        farmer.setName(name);
        farmer.setSurname(surname);
        farmer.setUsername(username);
        farmer.setPassword(passwordEncoder.encode(password));
        farmer.setContact(contact);
        farmer.setRegion(region);
        farmer.setRole(parsedRole);

        return farmerRepository.save(farmer);
    }

    public Farmer login(String username, String password) {

        Farmer farmer = farmerRepository.findByUsername(username)
                .orElseThrow(() -> new IllegalArgumentException("No account found with that username"));

        if (!passwordEncoder.matches(password, farmer.getPassword())) {
            throw new IllegalArgumentException("Incorrect password");
        }

        return farmer;
    }
}