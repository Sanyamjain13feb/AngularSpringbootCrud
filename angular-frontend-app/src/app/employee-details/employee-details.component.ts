import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../employee.service';
import { IEmployee } from '../employee';
import { ActivatedRoute, Router } from '@angular/router';
@Component({
  selector: 'app-employee-details',
  templateUrl: './employee-details.component.html',
  styleUrls: ['./employee-details.component.css']
})
export class EmployeeDetailsComponent implements OnInit {

  id!:number;
  employee !:IEmployee;
  constructor(
    private employeeService:EmployeeService,
    private router:Router,
    private route:ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.id=Number(this.route.snapshot.paramMap.get('id'));

    this.employeeService.getEmployeeById(this.id).subscribe({
      next:(data) =>(this.employee=data),
      error:(err)=>console.error('Errror loading employee details',err)
    });
  }
    // goBack() {
    // this.router.navigate(['/employees']);
    // }
}
