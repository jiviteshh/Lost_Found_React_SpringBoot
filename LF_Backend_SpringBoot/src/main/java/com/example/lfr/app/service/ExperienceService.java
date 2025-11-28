package com.example.lfr.app.service;

import com.example.lfr.app.dto.ExperienceRequest;
import com.example.lfr.app.dto.ExperienceResponse;
import com.example.lfr.app.model.ExperienceStatus;

import java.util.List;

public interface ExperienceService {
    ExperienceResponse submitExperience(ExperienceRequest request);
    List<ExperienceResponse> getAllExperiences(ExperienceStatus status);
    ExperienceResponse approveExperience(Long id);
    void deleteExperience(Long id);
}
