import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  userData = { email: '', password: '' };

  constructor(private authService: AuthService, private router: Router) {}

  login(): void {
    this.authService.login(this.userData).subscribe(
      () => {},
      (err) => alert(err.error.message || 'Login failed')
    );
  }

  register(): void {
    this.router.navigate(['/register']);
  }
}
