import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  
  private router = inject(Router);

  isLoggedIn() {
    if(localStorage.getItem('logged')){
      return true;
    }else{
      this.router.navigate(['login'])
      return false;
    }
  }

}
