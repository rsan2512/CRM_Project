import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CustomerLead, PageResponse } from '../models/models';

export interface LeadSearchParams {
  leadTypeId?: number | null;
  status?: string | null;
  priority?: string | null;
  city?: string | null;
  name?: string | null;
  mobile?: string | null;
  fromDate?: string | null;
  toDate?: string | null;
  q?: string | null;
  page?: number;
  size?: number;
  sortBy?: string;
  sortDir?: string;
}

@Injectable({ providedIn: 'root' })
export class CustomerLeadService {
  private apiUrl = `${environment.apiUrl}/customer-leads`;

  constructor(private http: HttpClient) {}

  search(params: LeadSearchParams): Observable<PageResponse<CustomerLead>> {
    let httpParams = new HttpParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== '') {
        httpParams = httpParams.set(key, value as string);
      }
    });
    return this.http.get<PageResponse<CustomerLead>>(this.apiUrl, { params: httpParams });
  }

  getById(id: number): Observable<CustomerLead> {
    return this.http.get<CustomerLead>(`${this.apiUrl}/${id}`);
  }

  create(dto: CustomerLead): Observable<CustomerLead> {
    return this.http.post<CustomerLead>(this.apiUrl, dto);
  }

  update(id: number, dto: CustomerLead): Observable<CustomerLead> {
    return this.http.put<CustomerLead>(`${this.apiUrl}/${id}`, dto);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  exportAll(): Observable<CustomerLead[]> {
    return this.http.get<CustomerLead[]>(`${this.apiUrl}/export`);
  }
}
