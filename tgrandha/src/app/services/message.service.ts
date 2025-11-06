// services/message.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class MessageService {
  private baseUrl = 'http://localhost:8080/api/talenthub/messages';
  constructor(private http: HttpClient) {}

  getMessages(chatRoom: string): Observable<any[]> {
    const params = new HttpParams().set('chatRoom', chatRoom);
    return this.http.get<any[]>(this.baseUrl, { params });
  }

  postMessage(message: any): Observable<any> {
    return this.http.post<any>(this.baseUrl, message);
  }
}
