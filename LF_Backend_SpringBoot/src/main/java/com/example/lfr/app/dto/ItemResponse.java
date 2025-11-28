package com.example.lfr.app.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ItemResponse {
    private Long id;
    private String title;
    private String description;
    private String location;
    private LocalDate date;
    private String contactName;
    private String contactPhone;
    private String imageUrl;
    private com.example.lfr.app.model.ItemStatus status;
}
