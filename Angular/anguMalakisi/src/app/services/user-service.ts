import { Injectable } from '@angular/core';

@Injectable({         //
  providedIn: 'root'
})
export class UserService {

  users = ["Roland"]
  ajouterNom(nom:string){
    this.users.push(nom)
  }
}
