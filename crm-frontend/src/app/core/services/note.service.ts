import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Note } from '../models/models';

@Injectable({ providedIn: 'root' })
export class NoteService {
  private apiUrl = `${environment.apiUrl}/notes`;

  constructor(private http: HttpClient) {}

  getForLead(leadId: number): Observable<Note[]> {
    return this.http.get<Note[]>(`${this.apiUrl}/lead/${leadId}`);
  }

  create(dto: Note): Observable<Note> {
    return this.http.post<Note>(this.apiUrl, dto);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
