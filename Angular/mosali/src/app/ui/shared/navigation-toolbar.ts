import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navigation-toolbar',
  imports: [RouterLink],
  templateUrl: './navigation-toolbar.html',
  styleUrl: './navigation-toolbar.scss'
})
export class NavigationToolbar {
  toolbarTitle = input.required<string>();
}
