import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  user: any;
  enrolledCourses: any[] = [];
  taskSubmissions: any[] = [];

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.authService.getUserProfile().subscribe(
      (profile) => {
        this.user = profile;
        this.enrolledCourses = profile.enrolledCourses;
        this.taskSubmissions = profile.taskSubmissions;
      },
      (err) => console.error('Failed to fetch profile', err)
    );
  }
}
