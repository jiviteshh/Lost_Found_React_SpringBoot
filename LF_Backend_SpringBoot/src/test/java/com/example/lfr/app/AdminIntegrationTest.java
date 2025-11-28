package com.example.lfr.app;

import com.example.lfr.app.dto.ReviewDTO;
import com.example.lfr.app.model.ItemStatus;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.HashMap;
import java.util.Map;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
public class AdminIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    public void testAdminAuth() throws Exception {
        // Test valid login
        Map<String, String> credentials = new HashMap<>();
        credentials.put("username", "admin");
        credentials.put("password", "admin123");

        mockMvc.perform(post("/admin/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(credentials)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.token").value("STATIC_ADMIN_TOKEN"));

        // Test invalid login
        credentials.put("password", "wrong");
        mockMvc.perform(post("/admin/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(credentials)))
                .andExpect(status().isUnauthorized());
    }

    @Test
    public void testReviewFlow() throws Exception {
        // Create Review
        ReviewDTO review = new ReviewDTO();
        review.setItemId(1L);
        review.setItemType(ItemStatus.FOUND);
        review.setRating(5);
        review.setFeedback("Great service!");

        String reviewJson = objectMapper.writeValueAsString(review);

        String response = mockMvc.perform(post("/api/reviews")
                .contentType(MediaType.APPLICATION_JSON)
                .content(reviewJson))
                .andExpect(status().isOk())
                .andReturn().getResponse().getContentAsString();
        
        // Extract ID (simplified for this test, assuming response structure)
        // In a real scenario, we'd parse the JSON to get the ID.
        
        // List Reviews (Admin)
        mockMvc.perform(get("/admin/reviews")
                .header("Authorization", "Bearer STATIC_ADMIN_TOKEN"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data").isArray());

        // Unauthorized access
        mockMvc.perform(get("/admin/reviews"))
                .andExpect(status().isUnauthorized());
    }
}
