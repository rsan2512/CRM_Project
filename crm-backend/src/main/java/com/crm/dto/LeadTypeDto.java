package com.crm.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class LeadTypeDto {
    private Long id;

    @NotBlank(message = "Type name is required")
    private String typeName;

    private String description;
    private LocalDateTime createdDate;
    private Long leadCount;
}
