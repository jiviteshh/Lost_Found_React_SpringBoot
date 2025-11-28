package com.example.lfr.app.controller;

import com.example.lfr.app.dto.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/admin")
public class AdminAuthController {

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<Map<String, String>>> login(@RequestBody Map<String, String> credentials) {
        String username = credentials.get("username");
        String password = credentials.get("password");

        if ("admin".equals(username) && "admin123".equals(password)) {
            Map<String, String> response = new HashMap<>();
            response.put("token", "STATIC_ADMIN_TOKEN");
            return ResponseEntity.ok(ApiResponse.success(response, "Login successful"));
        } else {
            return ResponseEntity.status(401).body(ApiResponse.error("Invalid credentials", 401));
        }
    }
}
