import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MaterialModule } from './shared/material.module';

import { LoginComponent } from './features/login/login.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { LeadTypeListComponent } from './features/lead-type/lead-type-list.component';
import { LeadTypeDialogComponent } from './features/lead-type/lead-type-dialog/lead-type-dialog.component';
import { CustomerLeadListComponent } from './features/customer-lead/customer-lead-list.component';
import { CustomerLeadFormComponent } from './features/customer-lead/customer-lead-form.component';
import { CustomerLeadDetailComponent } from './features/customer-lead/customer-lead-detail.component';
import { RemindersComponent } from './features/reminders/reminders.component';
import { ConfirmDialogComponent } from './shared/confirm-dialog/confirm-dialog.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    DashboardComponent,
    LeadTypeListComponent,
    LeadTypeDialogComponent,
    CustomerLeadListComponent,
    CustomerLeadFormComponent,
    CustomerLeadDetailComponent,
    RemindersComponent,
    ConfirmDialogComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    AppRoutingModule,
    MaterialModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
