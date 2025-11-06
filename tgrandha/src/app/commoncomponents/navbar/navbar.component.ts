import { Component, HostListener, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  isScrolled = false;
  isAuthenticated = false;
  showProfileDropdown = false;

  constructor(private router: Router, private authService: AuthService) {}

  ngOnInit() {
    this.authService.isLoggedIn.subscribe((status: boolean) => {
      this.isAuthenticated = status;
    });
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 50;
  }

  user() {
    this.router.navigate(['/login']);
  }

  toggleProfileDropdown() {
    this.showProfileDropdown = !this.showProfileDropdown;
  }

  goToDashboard() {
    this.router.navigate(['/dashboard']);
    this.showProfileDropdown = false;
  }

  logout() {
    this.authService.logout();
    this.showProfileDropdown = false;
  }
}
