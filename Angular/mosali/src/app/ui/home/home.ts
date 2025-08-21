import { Component } from '@angular/core';
import { ToolBar } from './tool-bar';
import { ListEmployes } from './list-employes';

@Component({
  selector: 'app-home',
  imports: [ToolBar, ListEmployes],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export default class Home {

}
