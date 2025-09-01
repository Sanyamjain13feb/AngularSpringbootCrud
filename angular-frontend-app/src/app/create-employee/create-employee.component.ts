import { Component, OnInit } from '@angular/core';
import { IEmployee } from '../employee';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EmployeeService } from '../employee.service';

@Component({
  selector: 'app-create-employee',
  templateUrl: './create-employee.component.html',
  styleUrls: ['./create-employee.component.css']
})
export class CreateEmployeeComponent implements OnInit {

  employee !:FormGroup;
  emp !:IEmployee;
  constructor(private fb: FormBuilder,private employeeService:EmployeeService
  ) { 
    
  }

  ngOnInit(): void {
     this.employee = this.fb.group({
      id: [0], // backend will usually generate this
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      emailId: ['', [Validators.required, Validators.email]]
    });
  }
  onSubmit(){
     if (this.employee.valid) {
      const employee: IEmployee = this.employee.value;
      console.log('Form Data:', employee);
       this.employeeService.createEmployee(employee).subscribe(data =>{
      this.emp=data;
      console.log('return data'+data);
      console.log('return data'+data);
    });
     }
    

  }
}
