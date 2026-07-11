package com.crm.service;

import com.crm.dto.LeadTypeDto;
import com.crm.entity.LeadType;
import com.crm.exception.BadRequestException;
import com.crm.exception.ResourceNotFoundException;
import com.crm.repository.CustomerLeadRepository;
import com.crm.repository.LeadTypeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class LeadTypeService {

    private final LeadTypeRepository leadTypeRepository;
    private final CustomerLeadRepository customerLeadRepository;

    public List<LeadTypeDto> getAll() {
        return leadTypeRepository.findAll().stream().map(this::toDto).collect(Collectors.toList());
    }

    public LeadTypeDto getById(Long id) {
        LeadType lt = leadTypeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Lead type not found with id " + id));
        return toDto(lt);
    }

    public LeadTypeDto create(LeadTypeDto dto) {
        leadTypeRepository.findByTypeNameIgnoreCase(dto.getTypeName()).ifPresent(lt -> {
            throw new BadRequestException("Lead type '" + dto.getTypeName() + "' already exists");
        });
        LeadType lt = new LeadType();
        lt.setTypeName(dto.getTypeName());
        lt.setDescription(dto.getDescription());
        return toDto(leadTypeRepository.save(lt));
    }

    public LeadTypeDto update(Long id, LeadTypeDto dto) {
        LeadType lt = leadTypeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Lead type not found with id " + id));
        lt.setTypeName(dto.getTypeName());
        lt.setDescription(dto.getDescription());
        return toDto(leadTypeRepository.save(lt));
    }

    public void delete(Long id) {
        LeadType lt = leadTypeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Lead type not found with id " + id));
        leadTypeRepository.delete(lt);
    }

    private LeadTypeDto toDto(LeadType lt) {
        LeadTypeDto dto = new LeadTypeDto();
        dto.setId(lt.getId());
        dto.setTypeName(lt.getTypeName());
        dto.setDescription(lt.getDescription());
        dto.setCreatedDate(lt.getCreatedDate());
        return dto;
    }
}
