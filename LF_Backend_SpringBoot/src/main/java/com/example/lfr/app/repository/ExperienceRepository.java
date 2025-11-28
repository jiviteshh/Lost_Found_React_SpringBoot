package com.example.lfr.app.repository;

import com.example.lfr.app.model.Experience;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ExperienceRepository extends JpaRepository<Experience, Long> {
    List<Experience> findAllByOrderByCreatedAtDesc();
    List<Experience> findByStatusOrderByCreatedAtDesc(com.example.lfr.app.model.ExperienceStatus status);
}
