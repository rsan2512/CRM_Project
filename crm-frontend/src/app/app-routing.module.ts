import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './features/login/login.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { LeadTypeListComponent } from './features/lead-type/lead-type-list.component';
import { CustomerLeadListComponent } from './features/customer-lead/customer-lead-list.component';
import { CustomerLeadFormComponent } from './features/customer-lead/customer-lead-form.component';
import { CustomerLeadDetailComponent } from './features/customer-lead/customer-lead-detail.component';
import { RemindersComponent } from './features/reminders/reminders.component';
import { AuthGuard } from './core/guards/auth.guard';

const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
  { path: 'lead-types', component: LeadTypeListComponent, canActivate: [AuthGuard] },
  { path: 'customer-leads', component: CustomerLeadListComponent, canActivate: [AuthGuard] },
  { path: 'customer-leads/new', component: CustomerLeadFormComponent, canActivate: [AuthGuard] },
  { path: 'customer-leads/:id/edit', component: CustomerLeadFormComponent, canActivate: [AuthGuard] },
  { path: 'customer-leads/:id', component: CustomerLeadDetailComponent, canActivate: [AuthGuard] },
  { path: 'reminders', component: RemindersComponent, canActivate: [AuthGuard] },
  { path: '**', redirectTo: 'dashboard' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
