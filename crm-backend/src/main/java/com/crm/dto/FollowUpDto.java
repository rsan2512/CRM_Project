package com.crm.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
public class FollowUpDto {
    private Long id;

    @NotNull(message = "Customer lead is required")
    private Long customerLeadId;

    private String customerName;
    private String mobile;

    @NotNull(message = "Follow-up date is required")
    private LocalDate followupDate;

    private String remarks;
    private String status;
    private LocalDate nextFollowupDate;
    private LocalDateTime createdDate;
}
