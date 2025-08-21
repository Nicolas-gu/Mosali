import { Component } from '@angular/core';
import { ReactiveForm } from './reactive-form';
import { NavigationToolbar } from '../shared/navigation-toolbar';

@Component({
  selector: 'app-add-employe',
  imports: [ReactiveForm, NavigationToolbar],
  templateUrl: './add-employe.html',
  styleUrl: './add-employe.scss'
})
export class AddEmploye {

}
