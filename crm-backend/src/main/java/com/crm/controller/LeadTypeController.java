package com.crm.controller;

import com.crm.dto.LeadTypeDto;
import com.crm.service.LeadTypeService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/lead-types")
@RequiredArgsConstructor
public class LeadTypeController {

    private final LeadTypeService leadTypeService;

    @GetMapping
    public List<LeadTypeDto> getAll() {
        return leadTypeService.getAll();
    }

    @GetMapping("/{id}")
    public LeadTypeDto getById(@PathVariable Long id) {
        return leadTypeService.getById(id);
    }

    @PostMapping
    public ResponseEntity<LeadTypeDto> create(@Valid @RequestBody LeadTypeDto dto) {
        return ResponseEntity.ok(leadTypeService.create(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<LeadTypeDto> update(@PathVariable Long id, @Valid @RequestBody LeadTypeDto dto) {
        return ResponseEntity.ok(leadTypeService.update(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        leadTypeService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
