import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StoryService {
  private apiUrl = 'http://localhost:8080/api/successstories';

  constructor(private http: HttpClient) { }

  getStories(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}
