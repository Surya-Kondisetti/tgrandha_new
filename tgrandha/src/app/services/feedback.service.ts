// services/feedback.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class FeedbackService {
  private baseUrl = 'http://localhost:8080/api/talenthub/feedbacks';
  constructor(private http: HttpClient) {}

  getFeedbacks(): Observable<any[]> {
    return this.http.get<any[]>(this.baseUrl);
  }

  createFeedback(feedback: any): Observable<any> {
    return this.http.post<any>(this.baseUrl, feedback);
  }
}
