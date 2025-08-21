import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  private router = inject(Router);

  onLoggin() {
    localStorage.setItem('logged', 'true');
    this.router.navigate(['/'])
  }
}
