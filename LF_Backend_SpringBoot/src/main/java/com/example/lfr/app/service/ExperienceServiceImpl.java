package com.example.lfr.app.service;

import com.example.lfr.app.dto.ExperienceRequest;
import com.example.lfr.app.dto.ExperienceResponse;
import com.example.lfr.app.exception.ResourceNotFoundException;
import com.example.lfr.app.model.Experience;
import com.example.lfr.app.model.ExperienceStatus;
import com.example.lfr.app.repository.ExperienceRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class ExperienceServiceImpl implements ExperienceService {

    private final ExperienceRepository experienceRepository;

    @Override
    public ExperienceResponse submitExperience(ExperienceRequest request) {
        log.info("Submitting new experience for user: {}", request.getUserName());
        Experience experience = new Experience();
        BeanUtils.copyProperties(request, experience);
        experience.setIsApproved(false); // Default to false

        Experience savedExperience = experienceRepository.save(experience);
        return mapToResponse(savedExperience);
    }

    @Override
    public List<ExperienceResponse> getAllExperiences(ExperienceStatus status) {
        log.info("Fetching all experiences");
        List<Experience> experiences;
        
        if (status != null) {
            experiences = experienceRepository.findByStatusOrderByCreatedAtDesc(status);
        } else {
            experiences = experienceRepository.findAllByOrderByCreatedAtDesc();
        }

        return experiences.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public ExperienceResponse approveExperience(Long id) {
        log.info("Approving experience with id: {}", id);
        Experience experience = experienceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Experience not found with id: " + id));
        
        experience.setIsApproved(!experience.getIsApproved()); // Toggle approval
        Experience savedExperience = experienceRepository.save(experience);
        return mapToResponse(savedExperience);
    }

    @Override
    public void deleteExperience(Long id) {
        log.info("Deleting experience with id: {}", id);
        Experience experience = experienceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Experience not found with id: " + id));
        experienceRepository.delete(experience);
    }

    private ExperienceResponse mapToResponse(Experience experience) {
        ExperienceResponse response = new ExperienceResponse();
        BeanUtils.copyProperties(experience, response);
        return response;
    }
}
