import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class MasterService {
  private apiUrl = `${environment.apiUrl}/master`;

  constructor(private http: HttpClient) { }

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'x-auth-token': token ? token : ''
    });
  }

  getClasses(): Observable<any> {
    return this.http.get(`${this.apiUrl}/classes`, { headers: this.getAuthHeaders() });
  }

  getSubjects(): Observable<any> {
    return this.http.get(`${this.apiUrl}/subjects`, { headers: this.getAuthHeaders() });
  }
}
