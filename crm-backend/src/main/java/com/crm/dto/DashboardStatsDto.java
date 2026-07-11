package com.crm.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DashboardStatsDto {
    private long totalLeads;
    private long todaysFollowups;
    private long pendingFollowups;
    private long hotCustomers;
    private long closedWon;
    private long closedLost;
    private long newLeadsThisMonth;
    private long overdueFollowups;
}
