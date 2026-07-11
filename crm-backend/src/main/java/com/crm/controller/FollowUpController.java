package com.crm.controller;

import com.crm.dto.FollowUpDto;
import com.crm.service.FollowUpService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/follow-ups")
@RequiredArgsConstructor
public class FollowUpController {

    private final FollowUpService followUpService;

    @GetMapping("/lead/{leadId}")
    public List<FollowUpDto> getHistory(@PathVariable Long leadId) {
        return followUpService.getHistoryForLead(leadId);
    }

    @GetMapping("/today")
    public List<FollowUpDto> getTodays() {
        return followUpService.getTodaysFollowups();
    }

    @GetMapping("/overdue")
    public List<FollowUpDto> getOverdue() {
        return followUpService.getOverdueFollowups();
    }

    @PostMapping
    public ResponseEntity<FollowUpDto> create(@Valid @RequestBody FollowUpDto dto) {
        return ResponseEntity.ok(followUpService.create(dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        followUpService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
