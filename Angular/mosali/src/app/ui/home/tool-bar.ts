import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tool-bar',
  imports: [],
  templateUrl: './tool-bar.html',
  styleUrl: './tool-bar.scss'
})
export class ToolBar {
  private router = inject(Router);

  onLogout(){
    localStorage.clear();
    this.router.navigate(['/login'])
  }
}
