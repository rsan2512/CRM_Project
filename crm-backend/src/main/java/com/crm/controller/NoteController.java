package com.crm.controller;

import com.crm.dto.NoteDto;
import com.crm.service.NoteService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notes")
@RequiredArgsConstructor
public class NoteController {

    private final NoteService noteService;

    @GetMapping("/lead/{leadId}")
    public List<NoteDto> getNotes(@PathVariable Long leadId) {
        return noteService.getNotesForLead(leadId);
    }

    @PostMapping
    public ResponseEntity<NoteDto> create(@Valid @RequestBody NoteDto dto) {
        return ResponseEntity.ok(noteService.create(dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        noteService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
