package com.crm.repository;

import com.crm.entity.CustomerLead;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import java.time.LocalDate;
import java.util.List;

public interface CustomerLeadRepository extends JpaRepository<CustomerLead, Long>, JpaSpecificationExecutor<CustomerLead> {

    long countByStatus(String status);

    long countByPriority(String priority);

    long countByNextFollowupDate(LocalDate date);

    long countByNextFollowupDateBefore(LocalDate date);

    List<CustomerLead> findByNextFollowupDate(LocalDate date);

    List<CustomerLead> findByNextFollowupDateBefore(LocalDate date);

    long countByCreatedDateBetween(java.time.LocalDateTime start, java.time.LocalDateTime end);
}
