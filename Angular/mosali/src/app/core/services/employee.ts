import { Injectable } from '@angular/core';
import { Employe } from '../models/employe.model';

@Injectable({
  providedIn: 'root'
})
export class Employee {
  employesList: Employe[] = [];

  addEmployee(employee:Employe){
    this.employesList.push(employee);
  }

  getEmployees(): Employe[]{
    return this.employesList;
  }

  getEmployee(index:number){
    return this.employesList[index];
  }

  editEmployee(i:number, e:Employe){
    this.employesList[i] = e;
  }

  deleteEmployee(index:number){
    this.employesList.splice(index, 1);
  }
}
