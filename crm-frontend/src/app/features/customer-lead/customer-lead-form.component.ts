import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CustomerLeadService } from '../../core/services/customer-lead.service';
import { LeadTypeService } from '../../core/services/lead-type.service';
import { LeadType, LEAD_STATUSES, LEAD_PRIORITIES } from '../../core/models/models';

@Component({
  selector: 'app-customer-lead-form',
  templateUrl: './customer-lead-form.component.html',
  styleUrls: ['./customer-lead-form.component.scss']
})
export class CustomerLeadFormComponent implements OnInit {
  form: FormGroup;
  leadTypes: LeadType[] = [];
  statuses = LEAD_STATUSES;
  priorities = LEAD_PRIORITIES;
  leadSources = ['Website', 'Referral', 'Walk-in', 'Phone Enquiry', 'Social Media', 'Advertisement', 'Other'];

  isEdit = false;
  leadId: number | null = null;
  saving = false;

  constructor(
    private fb: FormBuilder,
    private customerLeadService: CustomerLeadService,
    private leadTypeService: LeadTypeService,
    private route: ActivatedRoute,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.form = this.fb.group({
      customerName: ['', Validators.required],
      mobile: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      alternateNumber: [''],
      email: ['', Validators.email],
      leadTypeId: [null, Validators.required],
      city: [''],
      address: [''],
      requirement: [''],
      leadSource: [''],
      assignedExecutive: [''],
      discussionDetails: [''],
      visitDate: [null],
      nextFollowupDate: [null],
      status: ['New', Validators.required],
      priority: ['Warm', Validators.required]
    });
  }

  ngOnInit(): void {
    this.leadTypeService.getAll().subscribe(list => this.leadTypes = list);

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEdit = true;
      this.leadId = Number(idParam);
      this.customerLeadService.getById(this.leadId).subscribe(lead => {
        this.form.patchValue(lead);
      });
    }
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.snackBar.open('Please fix the highlighted fields', 'Close', { duration: 2500 });
      return;
    }
    this.saving = true;
    const payload = this.form.value;

    const obs = this.isEdit && this.leadId
      ? this.customerLeadService.update(this.leadId, payload)
      : this.customerLeadService.create(payload);

    obs.subscribe({
      next: (result) => {
        this.saving = false;
        this.snackBar.open(this.isEdit ? 'Lead updated' : 'Lead created', 'Close', { duration: 2000 });
        this.router.navigate(['/customer-leads', result.id]);
      },
      error: () => {
        this.saving = false;
        this.snackBar.open('Failed to save lead', 'Close', { duration: 3000 });
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/customer-leads']);
  }
}
