import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DashboardService } from '../../core/services/dashboard.service';
import { FollowUpService } from '../../core/services/follow-up.service';
import { DashboardStats, FollowUp } from '../../core/models/models';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  stats: DashboardStats | null = null;
  todaysFollowups: FollowUp[] = [];
  overdueFollowups: FollowUp[] = [];
  loading = true;

  constructor(
    private dashboardService: DashboardService,
    private followUpService: FollowUpService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.dashboardService.getStats().subscribe(stats => {
      this.stats = stats;
      this.loading = false;
    });
    this.followUpService.getTodays().subscribe(list => this.todaysFollowups = list);
    this.followUpService.getOverdue().subscribe(list => this.overdueFollowups = list);
  }

  goToLead(leadId?: number): void {
    if (leadId) {
      this.router.navigate(['/customer-leads', leadId]);
    }
  }
}
