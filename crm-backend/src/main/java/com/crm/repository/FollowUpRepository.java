package com.crm.repository;

import com.crm.entity.FollowUp;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FollowUpRepository extends JpaRepository<FollowUp, Long> {
    List<FollowUp> findByCustomerLead_IdOrderByFollowupDateDesc(Long customerLeadId);
}
