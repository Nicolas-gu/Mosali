import { Component, inject, input, OnInit } from '@angular/core';
import { NavigationToolbar } from '../shared/navigation-toolbar';
import { Employe } from '../../core/models/employe.model';
import { Employee } from '../../core/services/employee';
import { Router } from '@angular/router';
import { EmployeeInfo } from '../home/employee-info';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-detail-employe',
  imports: [NavigationToolbar, EmployeeInfo],
  templateUrl: './detail-employe.html',
  styleUrl: './detail-employe.scss'
})
export class DetailEmploye implements OnInit{
  id = input('id')
  employee!: Employe
  private es = inject(Employee)
  private router = inject(Router)
  private title = inject(Title)

  ngOnInit(): void {
    this.employee = this.es.getEmployee(Number(this.id()))
    if(this.employee){
      this.title.setTitle(`${this.employee.fullname} - Kazi`)
    }
    else {
      this.router.navigate(['/'])
    }
  }

  onEditEmploye(id:string, employee:Employe){
    employee.id = id;
    this.router.navigate(['/add-employe'], {
      state: employee
    })
  }

  onDeletteEmploye(id:string){
    this.es.deleteEmployee(Number(id));
    this.router.navigate(['/'])
  }
}
