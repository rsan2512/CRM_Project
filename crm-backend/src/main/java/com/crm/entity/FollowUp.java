package com.crm.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "follow_up")
@Data
public class FollowUp {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "customer_lead_id", nullable = false)
    private CustomerLead customerLead;

    @Column(name = "followup_date", nullable = false)
    private LocalDate followupDate;

    @Column(columnDefinition = "TEXT")
    private String remarks;

    @Column(length = 30)
    private String status;

    @Column(name = "next_followup_date")
    private LocalDate nextFollowupDate;

    @Column(name = "created_date")
    private LocalDateTime createdDate = LocalDateTime.now();
}
