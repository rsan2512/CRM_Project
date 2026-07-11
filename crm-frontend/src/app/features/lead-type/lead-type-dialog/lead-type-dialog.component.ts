import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { LeadType } from '../../../core/models/models';

@Component({
  selector: 'app-lead-type-dialog',
  template: `
    <h2 mat-dialog-title>{{ data ? 'Edit Lead Type' : 'Add Lead Type' }}</h2>
    <mat-dialog-content>
      <form [formGroup]="form">
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Type Name</mat-label>
          <input matInput formControlName="typeName" placeholder="e.g. School Admission">
          <mat-error *ngIf="form.get('typeName')?.hasError('required')">Type name is required</mat-error>
        </mat-form-field>
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Description</mat-label>
          <textarea matInput formControlName="description" rows="3"></textarea>
        </mat-form-field>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button (click)="dialogRef.close()">Cancel</button>
      <button mat-flat-button color="primary" (click)="save()">Save</button>
    </mat-dialog-actions>
  `
})
export class LeadTypeDialogComponent {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<LeadTypeDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: LeadType | null
  ) {
    this.form = this.fb.group({
      typeName: [data?.typeName || '', Validators.required],
      description: [data?.description || '']
    });
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.dialogRef.close(this.form.value);
  }
}
