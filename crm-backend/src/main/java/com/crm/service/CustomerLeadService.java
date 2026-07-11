package com.crm.service;

import com.crm.dto.CustomerLeadDto;
import com.crm.entity.CustomerLead;
import com.crm.entity.LeadType;
import com.crm.exception.ResourceNotFoundException;
import com.crm.repository.CustomerLeadRepository;
import com.crm.repository.LeadTypeRepository;
import jakarta.persistence.criteria.Predicate;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CustomerLeadService {

    private final CustomerLeadRepository customerLeadRepository;
    private final LeadTypeRepository leadTypeRepository;

    public Page<CustomerLeadDto> search(Long leadTypeId, String status, String priority, String city,
                                         String name, String mobile, LocalDate fromDate, LocalDate toDate,
                                         String globalSearch, int page, int size, String sortBy, String sortDir) {

        Specification<CustomerLead> spec = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (leadTypeId != null) {
                predicates.add(cb.equal(root.get("leadType").get("id"), leadTypeId));
            }
            if (status != null && !status.isBlank()) {
                predicates.add(cb.equal(root.get("status"), status));
            }
            if (priority != null && !priority.isBlank()) {
                predicates.add(cb.equal(root.get("priority"), priority));
            }
            if (city != null && !city.isBlank()) {
                predicates.add(cb.like(cb.lower(root.get("city")), "%" + city.toLowerCase() + "%"));
            }
            if (name != null && !name.isBlank()) {
                predicates.add(cb.like(cb.lower(root.get("customerName")), "%" + name.toLowerCase() + "%"));
            }
            if (mobile != null && !mobile.isBlank()) {
                predicates.add(cb.like(root.get("mobile"), "%" + mobile + "%"));
            }
            if (fromDate != null) {
                predicates.add(cb.greaterThanOrEqualTo(root.get("createdDate").as(LocalDate.class), fromDate));
            }
            if (toDate != null) {
                predicates.add(cb.lessThanOrEqualTo(root.get("createdDate").as(LocalDate.class), toDate));
            }
            if (globalSearch != null && !globalSearch.isBlank()) {
                String like = "%" + globalSearch.toLowerCase() + "%";
                predicates.add(cb.or(
                        cb.like(cb.lower(root.get("customerName")), like),
                        cb.like(root.get("mobile"), like),
                        cb.like(cb.lower(root.get("email")), like),
                        cb.like(cb.lower(root.get("city")), like),
                        cb.like(cb.lower(root.get("requirement")), like)
                ));
            }
            return cb.and(predicates.toArray(new Predicate[0]));
        };

        Sort sort = Sort.by(sortDir.equalsIgnoreCase("asc") ? Sort.Direction.ASC : Sort.Direction.DESC, sortBy);
        Pageable pageable = PageRequest.of(page, size, sort);

        return customerLeadRepository.findAll(spec, pageable).map(this::toDto);
    }

    public CustomerLeadDto getById(Long id) {
        CustomerLead cl = customerLeadRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Customer lead not found with id " + id));
        return toDto(cl);
    }

    public CustomerLeadDto create(CustomerLeadDto dto) {
        CustomerLead cl = new CustomerLead();
        mapDtoToEntity(dto, cl);
        return toDto(customerLeadRepository.save(cl));
    }

    public CustomerLeadDto update(Long id, CustomerLeadDto dto) {
        CustomerLead cl = customerLeadRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Customer lead not found with id " + id));
        mapDtoToEntity(dto, cl);
        return toDto(customerLeadRepository.save(cl));
    }

    public void delete(Long id) {
        CustomerLead cl = customerLeadRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Customer lead not found with id " + id));
        customerLeadRepository.delete(cl);
    }

    public List<CustomerLeadDto> getAllForExport() {
        return customerLeadRepository.findAll().stream().map(this::toDto).collect(Collectors.toList());
    }

    private void mapDtoToEntity(CustomerLeadDto dto, CustomerLead cl) {
        LeadType leadType = leadTypeRepository.findById(dto.getLeadTypeId())
                .orElseThrow(() -> new ResourceNotFoundException("Lead type not found with id " + dto.getLeadTypeId()));
        cl.setCustomerName(dto.getCustomerName());
        cl.setMobile(dto.getMobile());
        cl.setAlternateNumber(dto.getAlternateNumber());
        cl.setEmail(dto.getEmail());
        cl.setLeadType(leadType);
        cl.setCity(dto.getCity());
        cl.setAddress(dto.getAddress());
        cl.setRequirement(dto.getRequirement());
        cl.setLeadSource(dto.getLeadSource());
        cl.setAssignedExecutive(dto.getAssignedExecutive());
        cl.setDiscussionDetails(dto.getDiscussionDetails());
        cl.setVisitDate(dto.getVisitDate());
        cl.setNextFollowupDate(dto.getNextFollowupDate());
        cl.setStatus(dto.getStatus());
        cl.setPriority(dto.getPriority());
    }

    private CustomerLeadDto toDto(CustomerLead cl) {
        CustomerLeadDto dto = new CustomerLeadDto();
        dto.setId(cl.getId());
        dto.setCustomerName(cl.getCustomerName());
        dto.setMobile(cl.getMobile());
        dto.setAlternateNumber(cl.getAlternateNumber());
        dto.setEmail(cl.getEmail());
        dto.setLeadTypeId(cl.getLeadType().getId());
        dto.setLeadTypeName(cl.getLeadType().getTypeName());
        dto.setCity(cl.getCity());
        dto.setAddress(cl.getAddress());
        dto.setRequirement(cl.getRequirement());
        dto.setLeadSource(cl.getLeadSource());
        dto.setAssignedExecutive(cl.getAssignedExecutive());
        dto.setDiscussionDetails(cl.getDiscussionDetails());
        dto.setVisitDate(cl.getVisitDate());
        dto.setNextFollowupDate(cl.getNextFollowupDate());
        dto.setStatus(cl.getStatus());
        dto.setPriority(cl.getPriority());
        dto.setCreatedDate(cl.getCreatedDate());
        return dto;
    }
}
