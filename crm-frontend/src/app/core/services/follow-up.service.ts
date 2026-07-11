import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { FollowUp } from '../models/models';

@Injectable({ providedIn: 'root' })
export class FollowUpService {
  private apiUrl = `${environment.apiUrl}/follow-ups`;

  constructor(private http: HttpClient) {}

  getHistory(leadId: number): Observable<FollowUp[]> {
    return this.http.get<FollowUp[]>(`${this.apiUrl}/lead/${leadId}`);
  }

  getTodays(): Observable<FollowUp[]> {
    return this.http.get<FollowUp[]>(`${this.apiUrl}/today`);
  }

  getOverdue(): Observable<FollowUp[]> {
    return this.http.get<FollowUp[]>(`${this.apiUrl}/overdue`);
  }

  create(dto: FollowUp): Observable<FollowUp> {
    return this.http.post<FollowUp>(this.apiUrl, dto);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
