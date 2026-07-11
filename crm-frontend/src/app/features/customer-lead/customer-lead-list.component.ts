import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PageEvent } from '@angular/material/paginator';
import { Sort } from '@angular/material/sort';
import { debounceTime, distinctUntilChanged, Subject } from 'rxjs';
import { CustomerLeadService } from '../../core/services/customer-lead.service';
import { LeadTypeService } from '../../core/services/lead-type.service';
import { ExportService } from '../../core/services/export.service';
import { CustomerLead, LeadType, LEAD_STATUSES, LEAD_PRIORITIES } from '../../core/models/models';
import { ConfirmDialogComponent } from '../../shared/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-customer-lead-list',
  templateUrl: './customer-lead-list.component.html',
  styleUrls: ['./customer-lead-list.component.scss']
})
export class CustomerLeadListComponent implements OnInit {
  leads: CustomerLead[] = [];
  leadTypes: LeadType[] = [];
  statuses = LEAD_STATUSES;
  priorities = LEAD_PRIORITIES;

  displayedColumns = ['customerName', 'mobile', 'leadTypeName', 'city', 'status', 'priority', 'nextFollowupDate', 'actions'];

  totalElements = 0;
  pageSize = 10;
  pageIndex = 0;
  sortBy = 'createdDate';
  sortDir = 'desc';
  loading = true;

  filters = {
    q: '',
    leadTypeId: null as number | null,
    status: null as string | null,
    priority: null as string | null,
    city: '',
    mobile: ''
  };

  private searchSubject = new Subject<void>();

  constructor(
    private customerLeadService: CustomerLeadService,
    private leadTypeService: LeadTypeService,
    private exportService: ExportService,
    private router: Router,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.leadTypeService.getAll().subscribe(list => this.leadTypes = list);
    this.searchSubject.pipe(debounceTime(400), distinctUntilChanged()).subscribe(() => {
      this.pageIndex = 0;
      this.load();
    });
    this.load();
  }

  onFilterChange(): void {
    this.searchSubject.next();
  }

  load(): void {
    this.loading = true;
    this.customerLeadService.search({
      q: this.filters.q || null,
      leadTypeId: this.filters.leadTypeId,
      status: this.filters.status,
      priority: this.filters.priority,
      city: this.filters.city || null,
      mobile: this.filters.mobile || null,
      page: this.pageIndex,
      size: this.pageSize,
      sortBy: this.sortBy,
      sortDir: this.sortDir
    }).subscribe({
      next: (res) => {
        this.leads = res.content;
        this.totalElements = res.totalElements;
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.load();
  }

  onSortChange(sort: Sort): void {
    if (sort.direction) {
      this.sortBy = sort.active;
      this.sortDir = sort.direction;
    } else {
      this.sortBy = 'createdDate';
      this.sortDir = 'desc';
    }
    this.load();
  }

  clearFilters(): void {
    this.filters = { q: '', leadTypeId: null, status: null, priority: null, city: '', mobile: '' };
    this.pageIndex = 0;
    this.load();
  }

  addLead(): void {
    this.router.navigate(['/customer-leads/new']);
  }

  viewLead(lead: CustomerLead): void {
    this.router.navigate(['/customer-leads', lead.id]);
  }

  editLead(lead: CustomerLead, event: Event): void {
    event.stopPropagation();
    this.router.navigate(['/customer-leads', lead.id, 'edit']);
  }

  deleteLead(lead: CustomerLead, event: Event): void {
    event.stopPropagation();
    const ref = this.dialog.open(ConfirmDialogComponent, {
      width: '360px',
      data: { title: 'Delete Lead', message: `Delete lead for "${lead.customerName}"?` }
    });
    ref.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        this.customerLeadService.delete(lead.id!).subscribe(() => {
          this.snackBar.open('Lead deleted', 'Close', { duration: 2000 });
          this.load();
        });
      }
    });
  }

  exportExcel(): void {
    this.customerLeadService.exportAll().subscribe(all => this.exportService.exportToExcel(all));
  }

  exportPdf(): void {
    this.customerLeadService.exportAll().subscribe(all => this.exportService.exportToPdf(all));
  }

  priorityClass(priority: string): string {
    return 'priority-' + priority.toLowerCase().replace(/\s+/g, '-');
  }

  statusColor(status: string): string {
    const map: Record<string, string> = {
      'New': '#5c6bc0', 'Contacted': '#26a69a', 'Interested': '#7e57c2', 'Follow Up': '#fb8c00',
      'Visit Scheduled': '#29b6f6', 'Negotiation': '#ffa726', 'Closed Won': '#43a047',
      'Closed Lost': '#8d6e63', 'Not Interested': '#9e9e9e'
    };
    return map[status] || '#616161';
  }

  whatsappLink(mobile: string): string {
    const digits = mobile.replace(/\D/g, '');
    return `https://wa.me/91${digits}`;
  }
}
