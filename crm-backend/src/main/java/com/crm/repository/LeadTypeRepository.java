package com.crm.repository;

import com.crm.entity.LeadType;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface LeadTypeRepository extends JpaRepository<LeadType, Long> {
    Optional<LeadType> findByTypeNameIgnoreCase(String typeName);
}
