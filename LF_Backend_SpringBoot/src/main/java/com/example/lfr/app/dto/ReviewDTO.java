package com.example.lfr.app.dto;

import com.example.lfr.app.model.ItemStatus;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class ReviewDTO {
    private Long id;
    private Long itemId;
    private ItemStatus itemType;
    private Integer rating;
    private String feedback;
    private LocalDateTime createdAt;
}
