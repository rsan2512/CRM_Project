import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { CustomerLeadService } from '../../core/services/customer-lead.service';
import { FollowUpService } from '../../core/services/follow-up.service';
import { NoteService } from '../../core/services/note.service';
import { CustomerLead, FollowUp, Note, LEAD_STATUSES } from '../../core/models/models';
import { ConfirmDialogComponent } from '../../shared/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-customer-lead-detail',
  templateUrl: './customer-lead-detail.component.html',
  styleUrls: ['./customer-lead-detail.component.scss']
})
export class CustomerLeadDetailComponent implements OnInit {
  lead: CustomerLead | null = null;
  followUps: FollowUp[] = [];
  notes: Note[] = [];
  leadId!: number;
  loading = true;

  statuses = LEAD_STATUSES;
  followUpForm: FormGroup;
  noteForm: FormGroup;
  savingFollowUp = false;
  savingNote = false;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private customerLeadService: CustomerLeadService,
    private followUpService: FollowUpService,
    private noteService: NoteService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) {
    this.followUpForm = this.fb.group({
      followupDate: [new Date(), Validators.required],
      remarks: ['', Validators.required],
      status: ['Follow Up', Validators.required],
      nextFollowupDate: [null]
    });
    this.noteForm = this.fb.group({
      content: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.leadId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadAll();
  }

  loadAll(): void {
    this.loading = true;
    this.customerLeadService.getById(this.leadId).subscribe(lead => {
      this.lead = lead;
      this.loading = false;
    });
    this.loadFollowUps();
    this.loadNotes();
  }

  loadFollowUps(): void {
    this.followUpService.getHistory(this.leadId).subscribe(list => this.followUps = list);
  }

  loadNotes(): void {
    this.noteService.getForLead(this.leadId).subscribe(list => this.notes = list);
  }

  addFollowUp(): void {
    if (this.followUpForm.invalid) {
      this.followUpForm.markAllAsTouched();
      return;
    }
    this.savingFollowUp = true;
    const payload = { ...this.followUpForm.value, customerLeadId: this.leadId };
    this.followUpService.create(payload).subscribe({
      next: () => {
        this.savingFollowUp = false;
        this.snackBar.open('Follow-up added', 'Close', { duration: 2000 });
        this.followUpForm.reset({ followupDate: new Date(), remarks: '', status: 'Follow Up', nextFollowupDate: null });
        this.loadFollowUps();
        this.customerLeadService.getById(this.leadId).subscribe(lead => this.lead = lead);
      },
      error: () => { this.savingFollowUp = false; this.snackBar.open('Failed to add follow-up', 'Close', { duration: 3000 }); }
    });
  }

  addNote(): void {
    if (this.noteForm.invalid) {
      this.noteForm.markAllAsTouched();
      return;
    }
    this.savingNote = true;
    const payload = { ...this.noteForm.value, customerLeadId: this.leadId };
    this.noteService.create(payload).subscribe({
      next: () => {
        this.savingNote = false;
        this.noteForm.reset();
        this.loadNotes();
      },
      error: () => { this.savingNote = false; this.snackBar.open('Failed to add note', 'Close', { duration: 3000 }); }
    });
  }

  deleteNote(note: Note): void {
    const ref = this.dialog.open(ConfirmDialogComponent, {
      width: '360px',
      data: { title: 'Delete Note', message: 'Delete this note?' }
    });
    ref.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        this.noteService.delete(note.id!).subscribe(() => this.loadNotes());
      }
    });
  }

  editLead(): void {
    this.router.navigate(['/customer-leads', this.leadId, 'edit']);
  }

  goBack(): void {
    this.router.navigate(['/customer-leads']);
  }

  whatsappLink(mobile: string): string {
    const digits = mobile.replace(/\D/g, '');
    return `https://wa.me/91${digits}`;
  }

  priorityClass(priority: string): string {
    return 'priority-' + priority.toLowerCase().replace(/\s+/g, '-');
  }
}
