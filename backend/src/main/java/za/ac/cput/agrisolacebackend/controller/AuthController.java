package za.ac.cput.agrisolacebackend.controller;

import za.ac.cput.agrisolacebackend.domain.Farmer;
import za.ac.cput.agrisolacebackend.dto.AuthResponse;
import za.ac.cput.agrisolacebackend.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import za.ac.cput.agrisolacebackend.service.JwtUtil;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Map<String, String> request) {
        try {
            Farmer farmer = authService.register(
                    request.get("name"),
                    request.get("surname"),
                    request.get("username"),
                    request.get("password"),
                    request.get("contact"),
                    request.get("province"),
                    request.get("town"),
                    request.get("role")
            );

            String token = jwtUtil.generateToken(farmer.getUsername());

            AuthResponse response = new AuthResponse(
                    token,
                    farmer.getUsername(),
                    farmer.getRegion().getProvince(),
                    farmer.getRegion().getTownCity()
            );

            return ResponseEntity.status(201).body(response);

        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(400).body(Map.of("message", e.getMessage()));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> request) {
        try {
            Farmer farmer = authService.login(
                    request.get("username"),
                    request.get("password")
            );

            String token = jwtUtil.generateToken(farmer.getUsername());

            AuthResponse response = new AuthResponse(
                    token,
                    farmer.getUsername(),
                    farmer.getRegion().getProvince(),
                    farmer.getRegion().getTownCity()
            );

            return ResponseEntity.status(200).body(response);

        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(401).body(Map.of("message", e.getMessage()));
        }
    }
}