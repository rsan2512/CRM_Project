package com.crm.service;

import com.crm.dto.FollowUpDto;
import com.crm.entity.CustomerLead;
import com.crm.entity.FollowUp;
import com.crm.exception.ResourceNotFoundException;
import com.crm.repository.CustomerLeadRepository;
import com.crm.repository.FollowUpRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class FollowUpService {

    private final FollowUpRepository followUpRepository;
    private final CustomerLeadRepository customerLeadRepository;

    public List<FollowUpDto> getHistoryForLead(Long leadId) {
        return followUpRepository.findByCustomerLead_IdOrderByFollowupDateDesc(leadId)
                .stream().map(this::toDto).collect(Collectors.toList());
    }

    public FollowUpDto create(FollowUpDto dto) {
        CustomerLead lead = customerLeadRepository.findById(dto.getCustomerLeadId())
                .orElseThrow(() -> new ResourceNotFoundException("Customer lead not found with id " + dto.getCustomerLeadId()));

        FollowUp fu = new FollowUp();
        fu.setCustomerLead(lead);
        fu.setFollowupDate(dto.getFollowupDate());
        fu.setRemarks(dto.getRemarks());
        fu.setStatus(dto.getStatus());
        fu.setNextFollowupDate(dto.getNextFollowupDate());
        FollowUp saved = followUpRepository.save(fu);

        // keep the parent lead's next follow-up date & status in sync
        if (dto.getNextFollowupDate() != null) {
            lead.setNextFollowupDate(dto.getNextFollowupDate());
        }
        if (dto.getStatus() != null && !dto.getStatus().isBlank()) {
            lead.setStatus(dto.getStatus());
        }
        customerLeadRepository.save(lead);

        return toDto(saved);
    }

    public void delete(Long id) {
        FollowUp fu = followUpRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Follow-up not found with id " + id));
        followUpRepository.delete(fu);
    }

    public List<FollowUpDto> getTodaysFollowups() {
        return customerLeadRepository.findByNextFollowupDate(LocalDate.now())
                .stream().map(this::leadToFollowupPreview).collect(Collectors.toList());
    }

    public List<FollowUpDto> getOverdueFollowups() {
        return customerLeadRepository.findByNextFollowupDateBefore(LocalDate.now())
                .stream().map(this::leadToFollowupPreview).collect(Collectors.toList());
    }

    private FollowUpDto leadToFollowupPreview(CustomerLead cl) {
        FollowUpDto dto = new FollowUpDto();
        dto.setCustomerLeadId(cl.getId());
        dto.setCustomerName(cl.getCustomerName());
        dto.setMobile(cl.getMobile());
        dto.setNextFollowupDate(cl.getNextFollowupDate());
        dto.setStatus(cl.getStatus());
        return dto;
    }

    private FollowUpDto toDto(FollowUp fu) {
        FollowUpDto dto = new FollowUpDto();
        dto.setId(fu.getId());
        dto.setCustomerLeadId(fu.getCustomerLead().getId());
        dto.setCustomerName(fu.getCustomerLead().getCustomerName());
        dto.setMobile(fu.getCustomerLead().getMobile());
        dto.setFollowupDate(fu.getFollowupDate());
        dto.setRemarks(fu.getRemarks());
        dto.setStatus(fu.getStatus());
        dto.setNextFollowupDate(fu.getNextFollowupDate());
        dto.setCreatedDate(fu.getCreatedDate());
        return dto;
    }
}
