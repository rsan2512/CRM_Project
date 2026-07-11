package com.crm.service;

import com.crm.dto.NoteDto;
import com.crm.entity.CustomerLead;
import com.crm.entity.Note;
import com.crm.exception.ResourceNotFoundException;
import com.crm.repository.CustomerLeadRepository;
import com.crm.repository.NoteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class NoteService {

    private final NoteRepository noteRepository;
    private final CustomerLeadRepository customerLeadRepository;

    public List<NoteDto> getNotesForLead(Long leadId) {
        return noteRepository.findByCustomerLead_IdOrderByCreatedDateDesc(leadId)
                .stream().map(this::toDto).collect(Collectors.toList());
    }

    public NoteDto create(NoteDto dto) {
        CustomerLead lead = customerLeadRepository.findById(dto.getCustomerLeadId())
                .orElseThrow(() -> new ResourceNotFoundException("Customer lead not found with id " + dto.getCustomerLeadId()));
        Note note = new Note();
        note.setCustomerLead(lead);
        note.setContent(dto.getContent());
        return toDto(noteRepository.save(note));
    }

    public void delete(Long id) {
        Note note = noteRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Note not found with id " + id));
        noteRepository.delete(note);
    }

    private NoteDto toDto(Note note) {
        NoteDto dto = new NoteDto();
        dto.setId(note.getId());
        dto.setCustomerLeadId(note.getCustomerLead().getId());
        dto.setCustomerName(note.getCustomerLead().getCustomerName());
        dto.setContent(note.getContent());
        dto.setCreatedDate(note.getCreatedDate());
        return dto;
    }
}
