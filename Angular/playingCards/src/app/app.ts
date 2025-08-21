import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PlayingCards } from './playing-cards/playing-cards';

@Component({
  selector: 'app-root',
  imports: [PlayingCards],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('playingCards');
}
