import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FaqService {

  private apiUrl = 'http://localhost:8080/api/faqs';

  constructor(private http: HttpClient) {}

  getFAQs(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  createFAQ(faq: any): Observable<any> {
    return this.http.post(this.apiUrl, faq);
  }
}
