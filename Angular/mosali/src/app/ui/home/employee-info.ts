import { Component, input } from '@angular/core';
import { Employe } from '../../core/models/employe.model';

@Component({
  selector: 'app-employee-info',
  imports: [],
  templateUrl: './employee-info.html',
  styleUrl: './employee-info.scss'
})
export class EmployeeInfo {
  employee = input.required<Employe>()
}
