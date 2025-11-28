package com.example.lfr.app.model;

import jakarta.persistence.*;
import lombok.Data;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "experience", indexes = {
        @Index(name = "idx_experience_status", columnList = "status"),
        @Index(name = "idx_experience_rating", columnList = "rating")
})
@Data
public class Experience {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String userName;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ExperienceStatus status;

    @Column(nullable = false)
    private Integer rating;

    @Column(nullable = false, length = 200)
    private String feedback;

    @Column(nullable = false)
    private LocalDate recoveryDate;

    private String photoUrl;

    @Column(nullable = false)
    private Boolean isApproved = false;

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;
}
