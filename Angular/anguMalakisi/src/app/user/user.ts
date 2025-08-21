import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { UserService } from '../services/user-service';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.scss'
})
export class User {
 
  messageDeEnfant = "Ceci estt un message de l'enfant"
  @Input() messageRecupDuParent!: string;    // @Input va recevoir une valeur du parent
  userService = inject(UserService)

  ajouterNom(){
    this.userService.ajouterNom("Nina")
  }
}
