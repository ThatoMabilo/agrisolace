package za.ac.cput.agrisolacebackend.dto;

import za.ac.cput.agrisolacebackend.domain.Farmer;

public class FarmerDTO {

    private Long farmerId;
    private String name;
    private String surname;
    private String username;
    private String contact;
    private String role;
    private String province;
    private String townCity;

    public FarmerDTO(Farmer farmer) {
        this.farmerId = farmer.getFarmerId();
        this.name = farmer.getName();
        this.surname = farmer.getSurname();
        this.username = farmer.getUsername();
        this.contact = farmer.getContact();
        this.role = farmer.getRole().name();
        this.province = farmer.getRegion().getProvince();
        this.townCity = farmer.getRegion().getTownCity();
    }

    public Long getFarmerId() { return farmerId; }
    public String getName() { return name; }
    public String getSurname() { return surname; }
    public String getUsername() { return username; }
    public String getContact() { return contact; }
    public String getRole() { return role; }
    public String getProvince() { return province; }
    public String getTownCity() { return townCity; }
}