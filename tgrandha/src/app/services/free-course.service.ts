import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { FreeCourse } from '../models/free-course';

@Injectable({
  providedIn: 'root'
})
export class FreeCourseService {
 private apiUrl = 'http://localhost:8080/api/freecourses';

  constructor(private http: HttpClient) { }

  getFreeCourses(): Observable<FreeCourse[]> {
    return this.http.get<FreeCourse[]>(this.apiUrl);
  }

  addFreeCourse(freeCourse: FreeCourse): Observable<FreeCourse> {
    return this.http.post<FreeCourse>(this.apiUrl, freeCourse);
  }
}
