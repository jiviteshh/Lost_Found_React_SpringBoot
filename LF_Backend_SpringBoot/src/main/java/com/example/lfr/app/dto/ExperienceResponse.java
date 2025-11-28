package com.example.lfr.app.dto;

import com.example.lfr.app.model.ExperienceStatus;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
public class ExperienceResponse {
    private Long id;
    private String userName;
    private ExperienceStatus status;
    private Integer rating;
    private String feedback;
    private LocalDate recoveryDate;
    private String photoUrl;
    private Boolean isApproved;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
