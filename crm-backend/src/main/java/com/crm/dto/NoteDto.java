package com.crm.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class NoteDto {
    private Long id;

    @NotNull(message = "Customer lead is required")
    private Long customerLeadId;

    private String customerName;

    @NotBlank(message = "Note content is required")
    private String content;

    private LocalDateTime createdDate;
}
