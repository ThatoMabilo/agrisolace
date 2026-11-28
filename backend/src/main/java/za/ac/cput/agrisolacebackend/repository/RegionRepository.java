package za.ac.cput.agrisolacebackend.repository;

import za.ac.cput.agrisolacebackend.domain.Region;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RegionRepository extends JpaRepository<Region, Long> {
    java.util.Optional<Region> findByProvinceAndTownCity(String province, String townCity);
}