import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LeadType } from '../models/models';

@Injectable({ providedIn: 'root' })
export class LeadTypeService {
  private apiUrl = `${environment.apiUrl}/lead-types`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<LeadType[]> {
    return this.http.get<LeadType[]>(this.apiUrl);
  }

  getById(id: number): Observable<LeadType> {
    return this.http.get<LeadType>(`${this.apiUrl}/${id}`);
  }

  create(dto: LeadType): Observable<LeadType> {
    return this.http.post<LeadType>(this.apiUrl, dto);
  }

  update(id: number, dto: LeadType): Observable<LeadType> {
    return this.http.put<LeadType>(`${this.apiUrl}/${id}`, dto);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
