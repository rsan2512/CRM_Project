package com.crm.controller;

import com.crm.dto.CustomerLeadDto;
import com.crm.service.CustomerLeadService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/customer-leads")
@RequiredArgsConstructor
public class CustomerLeadController {

    private final CustomerLeadService customerLeadService;

    @GetMapping
    public Page<CustomerLeadDto> search(
            @RequestParam(required = false) Long leadTypeId,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String priority,
            @RequestParam(required = false) String city,
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String mobile,
            @RequestParam(required = false) @org.springframework.format.annotation.DateTimeFormat(iso = org.springframework.format.annotation.DateTimeFormat.ISO.DATE) LocalDate fromDate,
            @RequestParam(required = false) @org.springframework.format.annotation.DateTimeFormat(iso = org.springframework.format.annotation.DateTimeFormat.ISO.DATE) LocalDate toDate,
            @RequestParam(required = false) String q,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "createdDate") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir
    ) {
        return customerLeadService.search(leadTypeId, status, priority, city, name, mobile, fromDate, toDate, q, page, size, sortBy, sortDir);
    }

    @GetMapping("/export")
    public List<CustomerLeadDto> exportAll() {
        return customerLeadService.getAllForExport();
    }

    @GetMapping("/{id}")
    public CustomerLeadDto getById(@PathVariable Long id) {
        return customerLeadService.getById(id);
    }

    @PostMapping
    public ResponseEntity<CustomerLeadDto> create(@Valid @RequestBody CustomerLeadDto dto) {
        return ResponseEntity.ok(customerLeadService.create(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<CustomerLeadDto> update(@PathVariable Long id, @Valid @RequestBody CustomerLeadDto dto) {
        return ResponseEntity.ok(customerLeadService.update(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        customerLeadService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
