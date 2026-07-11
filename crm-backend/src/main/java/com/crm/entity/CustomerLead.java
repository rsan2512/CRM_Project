package com.crm.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "customer_lead")
@Data
public class CustomerLead {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "customer_name", nullable = false, length = 100)
    private String customerName;

    @Column(nullable = false, length = 20)
    private String mobile;

    @Column(name = "alternate_number", length = 20)
    private String alternateNumber;

    @Column(length = 100)
    private String email;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "lead_type_id", nullable = false)
    private LeadType leadType;

    @Column(length = 100)
    private String city;

    @Column(length = 255)
    private String address;

    @Column(columnDefinition = "TEXT")
    private String requirement;

    @Column(name = "lead_source", length = 100)
    private String leadSource;

    @Column(name = "assigned_executive", length = 100)
    private String assignedExecutive;

    @Column(name = "discussion_details", columnDefinition = "TEXT")
    private String discussionDetails;

    @Column(name = "visit_date")
    private LocalDate visitDate;

    @Column(name = "next_followup_date")
    private LocalDate nextFollowupDate;

    @Column(length = 30)
    private String status = "New";

    @Column(length = 20)
    private String priority = "Warm";

    @Column(name = "created_date")
    private LocalDateTime createdDate = LocalDateTime.now();
}
