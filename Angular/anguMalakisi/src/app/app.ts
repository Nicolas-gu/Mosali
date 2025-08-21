import { UserService } from './services/user-service';
import { CommonModule} from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';

import { User } from './user/user';


@Component({
  selector: 'app-root',
  imports: [CommonModule, User],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('anguMalakisi');

  isLoggin = false;
  afficheNom = false;
  affichePipe = false;
  imageUrl = './img/imgProgr.jpg';
  testPipeText = 'cOUcoU coMmEnt CA vA?';
  testPipeDate = new Date();
  testPipeNumber = 125436982.52
  testPipeArgent = 256324
  messageDuParent = "Ceci est un message du parent"
  noms = inject(UserService).users;
  
  users = [
    {id: 0, name: "Nicolas"},
    {id: 1, name: "Nina"},
    {id: 2, name: "Alex"},
    {id: 3, name: "Eden"},
    {id: 4, name: "Cookie"}
  ]

  // signals
  compteur = signal(0);
  doubleCompteur = computed(() => this.compteur()*2)

  incrementer(){
    this.compteur.update(value => value +1)
  }

  ajout10(){
    this.compteur.set(10)
  }

  loggin() {
    this.isLoggin = !this.isLoggin;
  }

  afficherNom() {
    this.afficheNom = !this.afficheNom;
  }

  afficherPipe() {
    this.affichePipe = !this.affichePipe;
  }

  recevoirNom(nom: string){
    this.noms.push(nom)
  }
 
}
