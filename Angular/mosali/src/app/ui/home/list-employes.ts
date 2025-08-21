import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Employee } from '../../core/services/employee';
import { EmployeeInfo } from './employee-info';

@Component({
  selector: 'app-list-employes',
  imports: [RouterLink, EmployeeInfo],
  templateUrl: './list-employes.html',
  styleUrl: './list-employes.scss'
})
export class ListEmployes {
  private es = inject(Employee);
  employes  = this.es.getEmployees();
}
