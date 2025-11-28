package com.example.lfr.app.model;

import jakarta.persistence.*;
import lombok.Data;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "reviews")
@Data
public class Review {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Long itemId;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ItemStatus itemType; // Using ItemStatus as type (LOST/FOUND) or we can use a separate enum if strictly LOST/FOUND needed. 
                                 // Requirement says ENUM: LOST, FOUND. ItemStatus has RETURNED too. 
                                 // Let's use ItemStatus for simplicity but validate input.

    @Column(nullable = false)
    private Integer rating;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String feedback;

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createdAt;
}
