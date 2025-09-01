import { Component, OnInit } from '@angular/core';
import {IEmployee} from '../employee';
import { EmployeeService } from '../employee.service';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';



@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.css']
})
export class EmployeeListComponent implements OnInit {

  employees : IEmployee[]|null;
  

  constructor(private employeeService:EmployeeService,private router:Router) { 
     this.employees=null;
  }

  ngOnInit(): void {
    this.getEmployees();
    
   /* this.employees=[{

      "id":1,
      "firstName":"Ramesh",
      "lastName":"fadatare",
      "emailId":"ramesh@gmail.com"
    },
    {
      "id":2,
      "firstName":"john",
      "lastName":"Cena",
      "emailId":"john@gmail.com"
    }];

    */
  }
  private getEmployees(){
    this.employeeService.getEmployeesList().subscribe(data =>{
      this.employees=data;
      console.log(data);
    });
  }
  
  updateEmployee(id:number){
    this.router.navigate(['update-employee',id]);
  }

  employeeDetails(id:number){
    this.router.navigate(['employee-details',id]);
  }
    
  deleteEmployee(id:number):void{
    this.employeeService.deleteEmployee(id).subscribe(data =>{
      console.log(data);
      this.getEmployees();
    });
  }
}
