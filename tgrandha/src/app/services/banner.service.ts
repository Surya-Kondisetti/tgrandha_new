// banner.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BannerService {
  private apiUrl = 'http://localhost:8080/api/banners';

  constructor(private http: HttpClient) { }

  getBanners(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getBannerById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  createBanner(banner: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, banner);
  }

  updateBanner(id: number, banner: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, banner);
  }

  deleteBanner(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
