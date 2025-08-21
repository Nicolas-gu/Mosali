import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Employe } from '../../core/models/employe.model';
import { Employee } from '../../core/services/employee';
import { Router } from '@angular/router';

@Component({
  selector: 'app-reactive-form',
  imports: [ReactiveFormsModule],
  templateUrl: './reactive-form.html',
  styleUrl: './reactive-form.scss'
})
export class ReactiveForm implements OnInit{

  clickSubmit = false;
  private formBuilder = inject(FormBuilder);
  private employeService = inject(Employee)
  private router = inject(Router)
  employeForm = this.formBuilder.nonNullable.group({
    fullname:['', [Validators.required]],
    email:['', [Validators.required, Validators.email]],
    phone:['', [Validators.required, Validators.pattern(/^\d+$/)]],
    sexe:['', [Validators.required]],
    adress: this.formBuilder.nonNullable.group({
      rue:['', [Validators.required]],
      numero:['', [Validators.required]],
      cp:['', [Validators.required]],
      ville:['', [Validators.required]],
      pays:['', [Validators.required]],
    }),
    hobbies: this.formBuilder.nonNullable.array([
      this.formBuilder.nonNullable.control('', [Validators.required])
    ])
  })

  ngOnInit(): void {
    if(history.state.fullname){
      const employee = history.state as Employe;
      this.employeForm.patchValue(employee)
    }
  }

  addHobbyForm(){
    const formControl = this.formBuilder.nonNullable.control('');
    this.employeForm.controls.hobbies.push(formControl);
  }

  removeHobbyForm(index:number){
     this.employeForm.controls.hobbies.removeAt(index);
  }

  onSubmit(){
    if(this.employeForm.valid){
      const employe: Employe = {
        ...this.employeForm.getRawValue()
      }
      this.employeService.addEmployee(employe);
      this.router.navigate(['/'])
    }
    else{
      this.employeForm.markAllAsTouched();
    }

  }
}
