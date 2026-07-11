import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FollowUpService } from '../../core/services/follow-up.service';
import { FollowUp } from '../../core/models/models';

@Component({
  selector: 'app-reminders',
  templateUrl: './reminders.component.html',
  styleUrls: ['./reminders.component.scss']
})
export class RemindersComponent implements OnInit {
  todaysFollowups: FollowUp[] = [];
  overdueFollowups: FollowUp[] = [];
  loading = true;

  constructor(private followUpService: FollowUpService, private router: Router) {}

  ngOnInit(): void {
    this.loading = true;
    this.followUpService.getTodays().subscribe(list => this.todaysFollowups = list);
    this.followUpService.getOverdue().subscribe(list => {
      this.overdueFollowups = list;
      this.loading = false;
    });
  }

  openLead(id?: number): void {
    if (id) this.router.navigate(['/customer-leads', id]);
  }

  whatsappLink(mobile?: string): string {
    if (!mobile) return '#';
    const digits = mobile.replace(/\D/g, '');
    return `https://wa.me/91${digits}`;
  }
}
