package com.example.lfr.app.controller;

import com.example.lfr.app.dto.ApiResponse;
import com.example.lfr.app.dto.ExperienceRequest;
import com.example.lfr.app.dto.ExperienceResponse;
import com.example.lfr.app.model.ExperienceStatus;
import com.example.lfr.app.service.ExperienceService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/experience")
@RequiredArgsConstructor
public class ExperienceController {

    private final ExperienceService experienceService;

    @PostMapping("/submit")
    public ResponseEntity<ApiResponse<ExperienceResponse>> submitExperience(@Valid @RequestBody ExperienceRequest request) {
        ExperienceResponse response = experienceService.submitExperience(request);
        return new ResponseEntity<>(ApiResponse.success(response, "Experience submitted successfully"), HttpStatus.CREATED);
    }

    @GetMapping("/list")
    public ResponseEntity<ApiResponse<List<ExperienceResponse>>> getAllExperiences(
            @RequestParam(required = false) ExperienceStatus status) {
        List<ExperienceResponse> responses = experienceService.getAllExperiences(status);
        return ResponseEntity.ok(ApiResponse.success(responses, "Experiences fetched successfully"));
    }

    @PatchMapping("/approve/{id}")
    public ResponseEntity<ApiResponse<ExperienceResponse>> approveExperience(@PathVariable Long id) {
        ExperienceResponse response = experienceService.approveExperience(id);
        String message = response.getIsApproved() ? "Experience approved successfully" : "Experience unapproved successfully";
        return ResponseEntity.ok(ApiResponse.success(response, message));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteExperience(@PathVariable Long id) {
        experienceService.deleteExperience(id);
        return ResponseEntity.ok(ApiResponse.success(null, "Experience deleted successfully"));
    }
}
