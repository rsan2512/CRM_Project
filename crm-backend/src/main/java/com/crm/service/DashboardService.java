package com.crm.service;

import com.crm.dto.DashboardStatsDto;
import com.crm.repository.CustomerLeadRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.YearMonth;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final CustomerLeadRepository customerLeadRepository;

    public DashboardStatsDto getStats() {
        long total = customerLeadRepository.count();
        long todaysFollowups = customerLeadRepository.countByNextFollowupDate(LocalDate.now());
        long overdue = customerLeadRepository.countByNextFollowupDateBefore(LocalDate.now());
        long hot = customerLeadRepository.countByPriority("Hot");
        long closedWon = customerLeadRepository.countByStatus("Closed Won");
        long closedLost = customerLeadRepository.countByStatus("Closed Lost");

        YearMonth ym = YearMonth.now();
        LocalDateTime monthStart = ym.atDay(1).atStartOfDay();
        LocalDateTime monthEnd = ym.atEndOfMonth().atTime(23, 59, 59);
        long newThisMonth = customerLeadRepository.countByCreatedDateBetween(monthStart, monthEnd);

        long pendingFollowups = todaysFollowups + overdue;

        return new DashboardStatsDto(total, todaysFollowups, pendingFollowups, hot, closedWon, closedLost, newThisMonth, overdue);
    }
}
