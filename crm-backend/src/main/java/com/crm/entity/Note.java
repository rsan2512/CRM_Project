package com.crm.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Entity
@Table(name = "notes")
@Data
public class Note {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "customer_lead_id", nullable = false)
    private CustomerLead customerLead;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String content;

    @Column(name = "created_date")
    private LocalDateTime createdDate = LocalDateTime.now();
}
