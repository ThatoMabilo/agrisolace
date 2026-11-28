package za.ac.cput.agrisolacebackend.domain;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "region")
@Getter
@Setter
public class Region {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long regionId;

    @Column(nullable = false)
    private String province;

    @Column(name = "town_city", nullable = false)
    private String townCity;

    @Column(name = "climate_zone")
    private String climateZone;
}
