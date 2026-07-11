import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { LeadTypeService } from '../../core/services/lead-type.service';
import { LeadType } from '../../core/models/models';
import { LeadTypeDialogComponent } from './lead-type-dialog/lead-type-dialog.component';
import { ConfirmDialogComponent } from '../../shared/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-lead-type-list',
  templateUrl: './lead-type-list.component.html',
  styleUrls: ['./lead-type-list.component.scss']
})
export class LeadTypeListComponent implements OnInit {
  leadTypes: LeadType[] = [];
  displayedColumns = ['typeName', 'description', 'createdDate', 'actions'];
  loading = true;

  constructor(
    private leadTypeService: LeadTypeService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.leadTypeService.getAll().subscribe({
      next: (data) => { this.leadTypes = data; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  openAdd(): void {
    const ref = this.dialog.open(LeadTypeDialogComponent, { width: '420px', data: null });
    ref.afterClosed().subscribe(result => {
      if (result) {
        this.leadTypeService.create(result).subscribe({
          next: () => { this.snackBar.open('Lead type added', 'Close', { duration: 2000 }); this.load(); },
          error: (err) => this.snackBar.open(err.error?.message || 'Failed to add', 'Close', { duration: 3000 })
        });
      }
    });
  }

  openEdit(lt: LeadType): void {
    const ref = this.dialog.open(LeadTypeDialogComponent, { width: '420px', data: lt });
    ref.afterClosed().subscribe(result => {
      if (result) {
        this.leadTypeService.update(lt.id!, result).subscribe({
          next: () => { this.snackBar.open('Lead type updated', 'Close', { duration: 2000 }); this.load(); },
          error: (err) => this.snackBar.open(err.error?.message || 'Failed to update', 'Close', { duration: 3000 })
        });
      }
    });
  }

  deleteLeadType(lt: LeadType): void {
    const ref = this.dialog.open(ConfirmDialogComponent, {
      width: '360px',
      data: { title: 'Delete Lead Type', message: `Delete "${lt.typeName}"? This cannot be undone.` }
    });
    ref.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        this.leadTypeService.delete(lt.id!).subscribe({
          next: () => { this.snackBar.open('Lead type deleted', 'Close', { duration: 2000 }); this.load(); },
          error: (err) => this.snackBar.open(err.error?.message || 'Cannot delete: leads exist for this type', 'Close', { duration: 3000 })
        });
      }
    });
  }
}
