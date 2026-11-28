package za.ac.cput.agrisolacebackend.repository;

import za.ac.cput.agrisolacebackend.domain.Farmer;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FarmerRepository extends JpaRepository<Farmer, Long> {
    java.util.Optional<Farmer> findByUsername(String username);
    java.util.Optional<Farmer> findBySurnameAndContact(String surname, String contact);
}