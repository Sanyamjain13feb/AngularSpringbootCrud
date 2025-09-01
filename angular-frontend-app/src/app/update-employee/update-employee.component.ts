import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { EmployeeService } from '../employee.service';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IEmployee } from '../employee';
@Component({
  selector: 'app-update-employee',
  templateUrl: './update-employee.component.html',
  styleUrls: ['./update-employee.component.css']
})
export class UpdateEmployeeComponent implements OnInit {

  employeeForm!:FormGroup;
  Id!: number;
  
  
  constructor(
    private employeeService:EmployeeService,
    private route:ActivatedRoute,
    private router:Router,
    private fb:FormBuilder
  ) { }

  ngOnInit(): void {
    this.Id = Number(this.route.snapshot.paramMap.get('id'));

     // Build form
    this.employeeForm = this.fb.group({
      id:[0] ,
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      emailId: ['', [Validators.required, Validators.email]]
    });


        // Load existing data
    this.employeeService.getEmployeeById(this.Id).subscribe({
      next: (emp) => this.employeeForm.patchValue(emp),
      error: (err) => console.error('Error loading employee', err)
    });
  }
  onSubmit(): void {
    if (this.employeeForm.valid) {
      const updatedEmployee: IEmployee = this.employeeForm.value;
      this.employeeService.updateEmployee(this.Id, updatedEmployee).subscribe({
        next: () => {
          console.log('Employee updated successfully');
          this.router.navigate(['/employees']); // redirect to list
        },
        error: (err) => console.error('Error updating employee', err)
      });
    }
  }

}
