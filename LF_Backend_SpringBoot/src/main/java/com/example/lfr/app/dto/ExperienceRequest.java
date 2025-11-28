package com.example.lfr.app.dto;

import com.example.lfr.app.model.ExperienceStatus;
import jakarta.validation.constraints.*;
import lombok.Data;

import java.time.LocalDate;

@Data
public class ExperienceRequest {

    @NotBlank(message = "User name is required")
    private String userName;

    @NotNull(message = "Status is required")
    private ExperienceStatus status;

    @NotNull(message = "Rating is required")
    @Min(value = 1, message = "Rating must be at least 1")
    @Max(value = 5, message = "Rating must be at most 5")
    private Integer rating;

    @NotBlank(message = "Feedback is required")
    @Size(max = 200, message = "Feedback must not exceed 200 characters")
    private String feedback;

    @NotNull(message = "Recovery date is required")
    private LocalDate recoveryDate;

    private String photoUrl;
}
