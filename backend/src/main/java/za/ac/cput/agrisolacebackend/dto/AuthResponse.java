package za.ac.cput.agrisolacebackend.dto;

public class AuthResponse {

    private String token;
    private String username;
    private String province;
    private String town;

    public AuthResponse(String token, String username, String province, String town) {
        this.token = token;
        this.username = username;
        this.province = province;
        this.town = town;
    }

    public String getToken() {
        return token;
    }

    public String getUsername() {
        return username;
    }

    public String getProvince() {
        return province;
    }

    public String getTown() {
        return town;
    }
}