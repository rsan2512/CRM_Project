package com.crm.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
public class CustomerLeadDto {
    private Long id;

    @NotBlank(message = "Customer name is required")
    private String customerName;

    @NotBlank(message = "Mobile number is required")
    @Pattern(regexp = "^[0-9]{10}$", message = "Mobile must be a 10 digit number")
    private String mobile;

    private String alternateNumber;

    @Email(message = "Enter a valid email")
    private String email;

    @NotNull(message = "Lead type is required")
    private Long leadTypeId;

    private String leadTypeName;

    private String city;
    private String address;
    private String requirement;
    private String leadSource;
    private String assignedExecutive;
    private String discussionDetails;
    private LocalDate visitDate;
    private LocalDate nextFollowupDate;

    @NotBlank(message = "Status is required")
    private String status;

    @NotBlank(message = "Priority is required")
    private String priority;

    private LocalDateTime createdDate;
}
